import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Chess, Move } from 'chess.js';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChessBoard } from '../../components/ChessBoard';
import { EngineClient } from '../../services/engine';
import { credentials } from '../../services/storage';
import { colors } from '../../theme';

export default function GameReview() {
  const params = useLocalSearchParams<{ pgn?: string; white?: string; black?: string; result?: string }>();
  const loaded = useMemo(() => {
    const game = new Chess();
    if (params.pgn) {
      try { game.loadPgn(params.pgn); } catch {}
    }
    return game;
  }, [params.pgn]);
  const history = useMemo(() => loaded.history({ verbose: true }) as Move[], [loaded]);
  const [ply, setPly] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [bestLines, setBestLines] = useState<string[]>([]);
  const [error, setError] = useState('');

  const position = useMemo(() => {
    const game = new Chess();
    for (let i = 0; i < ply; i += 1) game.move(history[i]);
    return game;
  }, [history, ply]);

  async function analyze() {
    setAnalyzing(true);
    setError('');
    try {
      const client = new EngineClient({
        apiUrl: process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:8787',
        getToken: credentials.getToken,
      });
      const results = await client.analyze(position.fen(), 12, 3);
      setBestLines(results.map((result, index) => `${index + 1}. ${result.pv.slice(0, 8).join(' ')}`));
    } catch (engineError) {
      setError(engineError instanceof Error ? engineError.message : 'Engine unavailable');
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.back}><Ionicons name="chevron-back" size={21} color={colors.text} /></Pressable>
        <View style={{ flex: 1 }}><Text style={styles.eyebrow}>GAME REVIEW</Text><Text style={styles.title} numberOfLines={1}>{params.white || 'White'} vs {params.black || 'Black'}</Text></View>
        <Pressable onPress={() => setFlipped(value => !value)} style={styles.iconButton}><Ionicons name="swap-vertical" size={18} color={colors.muted} /></Pressable>
      </View>

      <View style={styles.content}>
        <View style={styles.evalRow}>
          <View style={styles.playerBar}><View style={styles.blackAvatar}><Text style={styles.blackAvatarText}>♟</Text></View><Text style={styles.playerName}>{params.black || 'Black'}</Text><Text style={styles.result}>{params.result || '—'}</Text></View>
          <ChessBoard game={position} onMove={() => false} flipped={flipped} disabled />
          <View style={styles.playerBar}><View style={styles.whiteAvatar}><Text style={styles.whiteAvatarText}>♙</Text></View><Text style={styles.playerName}>{params.white || 'White'}</Text><Text style={styles.result}>{params.result || '—'}</Text></View>
        </View>

        <View style={styles.controls}>
          <Pressable onPress={() => setPly(0)} style={styles.control}><Ionicons name="play-skip-back" size={16} color={colors.muted} /></Pressable>
          <Pressable onPress={() => setPly(value => Math.max(0, value - 1))} style={styles.control}><Ionicons name="chevron-back" size={18} color={colors.muted} /></Pressable>
          <Text style={styles.counter}>{ply} / {history.length}</Text>
          <Pressable onPress={() => setPly(value => Math.min(history.length, value + 1))} style={styles.control}><Ionicons name="chevron-forward" size={18} color={colors.muted} /></Pressable>
          <Pressable onPress={() => setPly(history.length)} style={styles.control}><Ionicons name="play-skip-forward" size={16} color={colors.muted} /></Pressable>
        </View>

        <View style={styles.analysisCard}>
          <View style={styles.analysisHeader}><Text style={styles.analysisTitle}>STOCKFISH ANALYSIS</Text><Pressable onPress={analyze} disabled={analyzing} style={styles.analyzeButton}>{analyzing ? <ActivityIndicator size="small" color="#171B15" /> : <Text style={styles.analyzeText}>ANALYZE</Text>}</Pressable></View>
          {error ? <Text style={styles.error}>{error}</Text> : bestLines.length ? bestLines.map(line => <Text key={line} style={styles.line}>{line}</Text>) : <Text style={styles.placeholder}>Connect the analysis API, then inspect this position.</Text>}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg }, header: { height: 70, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: colors.border },
  back: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' }, eyebrow: { color: colors.muted, fontSize: 8, letterSpacing: 1.2, fontWeight: '800' }, title: { color: colors.text, fontSize: 15, fontWeight: '800', marginTop: 3 },
  iconButton: { width: 38, height: 38, borderWidth: 1, borderColor: colors.border, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1, paddingHorizontal: 18, paddingTop: 10 }, evalRow: {}, playerBar: { height: 38, flexDirection: 'row', alignItems: 'center', gap: 8 },
  blackAvatar: { width: 28, height: 28, borderRadius: 7, backgroundColor: '#303733', alignItems: 'center', justifyContent: 'center' }, blackAvatarText: { color: '#DDE1D8', fontSize: 18 },
  whiteAvatar: { width: 28, height: 28, borderRadius: 7, backgroundColor: '#E5E7DB', alignItems: 'center', justifyContent: 'center' }, whiteAvatarText: { color: '#59624D', fontSize: 18 },
  playerName: { flex: 1, color: colors.text, fontSize: 11, fontWeight: '700' }, result: { color: colors.muted, fontSize: 9 },
  controls: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7 }, control: { width: 34, height: 34, borderWidth: 1, borderColor: colors.border, borderRadius: 7, alignItems: 'center', justifyContent: 'center' }, counter: { minWidth: 70, color: colors.muted, fontSize: 9, textAlign: 'center' },
  analysisCard: { minHeight: 110, borderWidth: 1, borderColor: colors.border, borderRadius: 10, backgroundColor: colors.panel, padding: 12 }, analysisHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  analysisTitle: { color: colors.muted, fontSize: 8, letterSpacing: 1.1, fontWeight: '800' }, analyzeButton: { height: 27, minWidth: 72, borderRadius: 6, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center' }, analyzeText: { color: '#171B15', fontSize: 8, fontWeight: '800' },
  placeholder: { marginTop: 18, color: colors.muted, fontSize: 10 }, line: { marginTop: 7, color: colors.text, fontFamily: 'monospace', fontSize: 10 }, error: { marginTop: 12, color: colors.red, fontSize: 10 },
});
