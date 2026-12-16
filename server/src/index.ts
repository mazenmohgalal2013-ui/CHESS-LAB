import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pg from 'pg';
import { z } from 'zod';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json({ limit: '2mb' }));

const pool = process.env.DATABASE_URL
  ? new pg.Pool({ connectionString: process.env.DATABASE_URL })
  : null;

const jwtSecret = process.env.JWT_SECRET || 'development-only-secret-change-me';

function auth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ error: 'Authentication required' });
  try {
    (req as express.Request & { user?: { id: string } }).user = jwt.verify(token, jwtSecret) as { id: string };
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

app.get('/api/health', (_req, res) => res.json({ ok: true, stockfish: Boolean(process.env.STOCKFISH_PATH) }));

app.post('/api/auth/register', async (req, res) => {
  const parsed = z.object({ email: z.string().email(), password: z.string().min(8), displayName: z.string().max(80).optional() }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0]?.message });
  if (!pool) return res.status(503).json({ error: 'DATABASE_URL is not configured' });
  const id = randomUUID();
  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  try {
    await pool.query(
      'INSERT INTO users (id, email, password_hash, display_name) VALUES ($1, $2, $3, $4)',
      [id, parsed.data.email.toLowerCase(), passwordHash, parsed.data.displayName || null],
    );
    const token = jwt.sign({ id }, jwtSecret, { expiresIn: '7d' });
    res.status(201).json({ token });
  } catch (error: unknown) {
    if (typeof error === 'object' && error && 'code' in error && error.code === '23505') {
      return res.status(409).json({ error: 'An account already exists with that email' });
    }
    res.status(500).json({ error: 'Could not create account' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const parsed = z.object({ email: z.string().email(), password: z.string().min(1) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid email or password' });
  if (!pool) return res.status(503).json({ error: 'DATABASE_URL is not configured' });
  const result = await pool.query('SELECT id, password_hash FROM users WHERE email=$1', [parsed.data.email.toLowerCase()]);
  const user = result.rows[0];
  if (!user || !(await bcrypt.compare(parsed.data.password, user.password_hash))) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }
  res.json({ token: jwt.sign({ id: user.id }, jwtSecret, { expiresIn: '7d' }) });
});

app.post('/api/analyze', auth, async (req, res) => {
  const parsed = z.object({
    fen: z.string().regex(/^(?:[pnbrqkPNBRQK1-8]+\/){7}[pnbrqkPNBRQK1-8]+\s+[wb]\s+[KQkq-]+\s+[a-h-][1-8-]?\s+\d+\s+\d+$/),
    depth: z.number().int().min(1).max(25).default(12),
    multipv: z.number().int().min(1).max(5).default(3),
  }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid position or analysis settings' });

  const binary = process.env.STOCKFISH_PATH;
  if (!binary) return res.status(503).json({ error: 'STOCKFISH_PATH is not configured on the server' });

  const engine = spawn(binary, [], { stdio: ['pipe', 'pipe', 'inherit'] });
  const lines: string[] = [];
  let timer: NodeJS.Timeout;
  let finished = false;
  let uciReady = false;
  let isReady = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    engine.kill('SIGTERM');

    const parsedLines = lines.flatMap(line => {
      if (!line.startsWith('info ') || !line.includes(' pv ')) return [];
      const depth = Number(line.match(/\bdepth (\d+)/)?.[1]);
      const multipv = Number(line.match(/\bmultipv (\d+)/)?.[1] || 1);
      const pv = line.match(/\bpv (.+)$/)?.[1]?.split(/\s+/).slice(0, 12) || [];
      const cpMatch = line.match(/\bscore cp (-?\d+)/);
      const mateMatch = line.match(/\bscore mate (-?\d+)/);
      return [{
        fen: parsed.data.fen,
        depth,
        multipv,
        pv,
        ...(cpMatch ? { scoreCp: Number(cpMatch[1]) } : {}),
        ...(mateMatch ? { scoreMate: Number(mateMatch[1]) } : {}),
      }];
    });

    const latest = new Map<number, { fen: string; depth: number; multipv: number; pv: string[]; scoreCp?: number; scoreMate?: number }>();
    for (const result of parsedLines) latest.set(result.multipv, result);
    res.json([...latest.entries()].sort((a, b) => a[0] - b[0]).map(([, result]) => result));
  };

  engine.stdout.setEncoding('utf8');
  engine.stdout.on('data', chunk => {
    for (const line of chunk.split(/\r?\n/).filter(Boolean)) {
      lines.push(line);
      if (line === 'uciok') uciReady = true;
      if (line === 'readyok') {
        isReady = true;
        if (uciReady) {
          engine.stdin.write(`position fen ${parsed.data.fen}\n`);
          engine.stdin.write(`go depth ${parsed.data.depth}\n`);
        }
      }
      if (line.startsWith('bestmove ')) finish();
    }
  });
  engine.stdin.write('uci\n');
  engine.stdin.write('setoption name Threads value 2\n');
  engine.stdin.write(`setoption name MultiPV value ${parsed.data.multipv}\n`);
  engine.stdin.write('isready\n');
  timer = setTimeout(finish, 30_000);
});

const port = Number(process.env.PORT || 8787);
app.listen(port, () => console.log(`Chess Lab API listening on http://0.0.0.0:${port}`));
