import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Screen } from '../../components/Screen';
import { ChessComGame, fetchChessComGames } from '../../services/chesscom';
import { preferences } from '../../services/storage';
import { colors } from '../../theme';

function shortDate(timestamp: number) {
  return new Date(timestamp * 1000).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function ReviewScreen() {
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [games, setGames] = useState<ChessComGame[]>([]);

  useEffect(() => {
    preferences.get('chesscom.username', '').then(setUsername);
  }, []);

  async function loadGames() {
    if (!username.trim()) return Alert.alert('Username required', 'Enter your public Chess.com username.');
    setLoading(true);
    try {
      const next = await fetchChessComGames(username);
      setGames(next);
      await preferences.set('chesscom.username', username.trim());
      if (!next.length) Alert.alert('No games found', 'No games were published in the most recent months.');
    } catch (error) {
      Alert.alert('Could not load games', error instanceof Error ? error.message : 'Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <View style={styles.header}>
        <View><Text style={styles.eyebrow}>GAME LIBRARY</Text><Text style={styles.title}>Game Review</Text></View>
        <View style={styles.engineBadge}><View style={styles.liveDot} /><Text style={styles.engineText}>ENGINE READY</Text></View>
      </View>

      <View style={styles.searchCard}>
        <Text style={styles.label}>CHESS.COM USERNAME</Text>
        <View style={styles.inputRow}>
          <TextInput
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
            placeholder="e.g. Hikaru"
            placeholderTextColor="#69736C"
            style={styles.input}
          />
          <Pressable onPress={loadGames} disabled={loading} style={styles.loadButton}>
            {loading ? <ActivityIndicator color="#171B15" /> : <Ionicons name="search" size={18} color="#171B15" />}
          </Pressable>
        </View>
        <Text style={styles.privacy}>Public data only. Your password is never requested or stored.</Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>RECENT GAMES</Text>
        <Text style={styles.gameCount}>{games.length} GAMES</Text>
      </View>

      {games.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}><Ionicons name="documents-outline" size={25} color={colors.muted} /></View>
          <Text style={styles.emptyTitle}>Your game history starts here</Text>
          <Text style={styles.emptyCopy}>Enter a public Chess.com username to retrieve published games.</Text>
        </View>
      ) : games.map((game, index) => (
        <Pressable
          key={`${game.url}-${index}`}
          onPress={() => router.push({ pathname: '/game/[id]', params: { id: String(index), pgn: game.pgn, white: game.white.username, black: game.black.username, result: game.white.result === 'win' ? '1-0' : game.black.result === 'win' ? '0-1' : '½-½' } })}
          style={styles.gameRow}
        >
          <View style={styles.resultBadge}><Text style={styles.resultText}>{game.white.result === 'win' || game.black.result === 'win' ? 'W/L' : '½'}</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.opponent}>{game.white.username} vs {game.black.username}</Text>
            <Text style={styles.gameMeta}>{shortDate(game.endTime)} · {game.timeControl}</Text>
          </View>
          <Ionicons name="chevron-forward" size={17} color={colors.muted} />
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { height: 78, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { color: colors.muted, fontSize: 9, letterSpacing: 1.5, fontWeight: '800' }, title: { marginTop: 3, color: colors.text, fontSize: 24, fontWeight: '800' },
  engineBadge: { height: 27, flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderColor: '#3B4932', borderRadius: 6, backgroundColor: '#1D251A', paddingHorizontal: 8 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.lime }, engineText: { color: '#BFD2A6', fontSize: 8, fontWeight: '800' },
  searchCard: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.panel, padding: 14 }, label: { color: colors.muted, fontSize: 8, fontWeight: '800', letterSpacing: 1.1 },
  inputRow: { height: 43, flexDirection: 'row', marginTop: 8, gap: 8 }, input: { flex: 1, borderWidth: 1, borderColor: '#3A433D', borderRadius: 8, backgroundColor: '#111512', color: colors.text, paddingHorizontal: 12, fontSize: 12 },
  loadButton: { width: 43, borderRadius: 8, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center' }, privacy: { marginTop: 9, color: '#758078', fontSize: 9 },
  sectionHeader: { height: 58, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: 11 }, sectionTitle: { color: colors.text, fontSize: 12, fontWeight: '800' }, gameCount: { color: colors.muted, fontSize: 8, letterSpacing: 1 },
  empty: { minHeight: 220, borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.panel, alignItems: 'center', justifyContent: 'center', padding: 25 },
  emptyIcon: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#252C27', alignItems: 'center', justifyContent: 'center', marginBottom: 13 }, emptyTitle: { color: colors.text, fontSize: 13, fontWeight: '800' }, emptyCopy: { maxWidth: 230, color: colors.muted, fontSize: 10, lineHeight: 16, textAlign: 'center', marginTop: 6 },
  gameRow: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: 11, borderBottomWidth: 1, borderBottomColor: colors.border }, resultBadge: { width: 38, height: 38, borderRadius: 9, backgroundColor: '#252C27', alignItems: 'center', justifyContent: 'center' }, resultText: { color: colors.lime, fontSize: 11, fontWeight: '800' },
  opponent: { color: colors.text, fontSize: 12, fontWeight: '700' }, gameMeta: { color: colors.muted, fontSize: 9, marginTop: 4 },
});
