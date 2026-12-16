import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';

test('loads standard opening PGN and advances legal moves', () => {
  const chess = new Chess();
  chess.loadPgn('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6');
  const history = chess.history({ verbose: true });
  assert.equal(history.length, 6);
  assert.equal(history[0].san, 'e4');
  assert.equal(history[5].san, 'a6');
});

test('rejects illegal move and identifies checkmate', () => {
  const chess = new Chess();
  assert.throws(() => chess.move('e5'), /Invalid move|Move not allowed/);
  chess.loadPgn('1. f3 e5 2. g4 Qh4#');
  assert.equal(chess.isCheckmate(), true);
});
