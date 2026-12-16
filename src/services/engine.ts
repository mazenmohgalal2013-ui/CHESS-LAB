export type EngineResult = {
  fen: string;
  depth: number;
  multipv: number;
  pv: string[];
  scoreCp?: number;
  scoreMate?: number;
  bestMove?: string;
};

export type EngineClientOptions = {
  apiUrl: string;
  getToken?: () => Promise<string | null>;
};

export class EngineClient {
  constructor(private options: EngineClientOptions) {}

  async analyze(fen: string, depth = 14, multipv = 3): Promise<EngineResult[]> {
    const token = await this.options.getToken?.();
    const response = await fetch(`${this.options.apiUrl.replace(/\/$/, '')}/api/analyze`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ fen, depth, multipv }),
    });
    if (!response.ok) {
      const body = await response.text();
      throw new Error(body || 'The Stockfish analysis server is unavailable');
    }
    return response.json();
  }
}
