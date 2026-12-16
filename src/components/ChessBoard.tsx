import { Chess, Square, PieceSymbol, Color } from 'chess.js';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const glyph: Record<Color, Record<PieceSymbol, string>> = {
  w: { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' },
  b: { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' },
};

export function ChessBoard({
  game,
  onMove,
  flipped = false,
  disabled = false,
}: {
  game: Chess;
  onMove: (from: Square, to: Square) => boolean;
  flipped?: boolean;
  disabled?: boolean;
}) {
  const [selected, setSelected] = useState<Square | null>(null);
  const ranks = flipped ? [1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1];
  const files = flipped ? ['h', 'g', 'f', 'e', 'd', 'c', 'b', 'a'] : ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const legalTargets = useMemo(() => selected
    ? new Set(game.moves({ square: selected, verbose: true }).map(move => move.to))
    : new Set<string>(), [game, selected]);

  function pressSquare(square: Square) {
    if (disabled) return;
    const piece = game.get(square);
    if (selected) {
      if (legalTargets.has(square)) {
        if (onMove(selected, square)) setSelected(null);
        return;
      }
      setSelected(piece?.color === game.turn() ? square : null);
      return;
    }
    if (piece?.color === game.turn()) setSelected(square);
  }

  return (
    <View style={styles.board}>
      {ranks.map((rank, row) => files.map((file, column) => {
        const square = `${file}${rank}` as Square;
        const piece = game.get(square);
        const light = (column + row + (flipped ? 1 : 0)) % 2 === 0;
        const isSelected = selected === square;
        const isTarget = legalTargets.has(square);
        return (
          <Pressable
            key={square}
            onPress={() => pressSquare(square)}
            style={[
              styles.square,
              { backgroundColor: light ? '#ECE9D8' : '#7D967C' },
              isSelected && styles.selected,
            ]}
          >
            {piece && <Text style={[styles.piece, piece.color === 'w' ? styles.whitePiece : styles.blackPiece]}>{glyph[piece.color][piece.type]}</Text>}
            {isTarget && <View style={styles.targetDot} />}
            {column === 0 && <Text style={[styles.rank, { color: light ? '#7D967C' : '#ECE9D8' }]}>{rank}</Text>}
            {row === 7 && <Text style={[styles.file, { color: light ? '#7D967C' : '#ECE9D8' }]}>{file}</Text>}
          </Pressable>
        );
      }))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { width: '100%', aspectRatio: 1, flexDirection: 'row', flexWrap: 'wrap', borderRadius: 5, overflow: 'hidden' },
  square: { width: '12.5%', height: '12.5%', alignItems: 'center', justifyContent: 'center' },
  selected: { shadowColor: '#CBEA7B', shadowOpacity: 1, shadowRadius: 8 },
  piece: { zIndex: 2, fontFamily: 'System', fontSize: 38, lineHeight: 42 },
  whitePiece: { color: '#FFFEF1', textShadowColor: '#59624D', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 1 },
  blackPiece: { color: '#252D27', textShadowColor: '#D4D8C8', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 1 },
  targetDot: { position: 'absolute', width: 12, height: 12, borderRadius: 6, backgroundColor: '#1D261C88' },
  rank: { position: 'absolute', left: 3, top: 1, fontSize: 9, fontWeight: '700' },
  file: { position: 'absolute', right: 3, bottom: 1, fontSize: 9, fontWeight: '700' },
});
