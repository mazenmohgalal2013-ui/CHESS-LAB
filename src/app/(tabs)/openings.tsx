import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { colors } from '../../theme';

const openings = [
  { name: 'Sicilian Defense', eco: 'B20–B99', games: 0 },
  { name: 'Queen’s Gambit', eco: 'D06–D69', games: 0 },
  { name: 'Italian Game', eco: 'C50–C59', games: 0 },
  { name: 'King’s Indian', eco: 'E60–E99', games: 0 },
];

export default function OpeningsScreen() {
  const [query, setQuery] = useState('');
  const shown = openings.filter(opening => opening.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <Screen>
      <View style={styles.header}><View><Text style={styles.eyebrow}>YOUR REPERTOIRE</Text><Text style={styles.title}>Opening Explorer</Text></View></View>
      <View style={styles.search}>
        <Ionicons name="search" size={16} color={colors.muted} />
        <TextInput value={query} onChangeText={setQuery} placeholder="Search openings" placeholderTextColor="#69736C" style={styles.input} />
      </View>
      <View style={styles.summary}>
        <View><Text style={styles.summaryValue}>—</Text><Text style={styles.summaryLabel}>GAMES PLAYED</Text></View>
        <View style={styles.summaryDivider} />
        <View><Text style={styles.summaryValue}>—</Text><Text style={styles.summaryLabel}>REPERTOIRE SCORE</Text></View>
      </View>
      <Text style={styles.sectionTitle}>OPENING FAMILY</Text>
      {shown.map(opening => (
        <Pressable key={opening.eco} style={styles.row}>
          <View style={styles.ecoBadge}><Text style={styles.ecoText}>{opening.eco.split('–')[0]}</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.openingName}>{opening.name}</Text>
            <Text style={styles.openingMeta}>{opening.eco} · {opening.games} personal games</Text>
          </View>
          <Ionicons name="chevron-forward" size={17} color={colors.muted} />
        </Pressable>
      ))}
      {!shown.length && <Text style={styles.noResults}>No opening matches this search.</Text>}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { height: 78, justifyContent: 'center' }, eyebrow: { color: colors.muted, fontSize: 9, letterSpacing: 1.5, fontWeight: '800' }, title: { marginTop: 3, color: colors.text, fontSize: 24, fontWeight: '800' },
  search: { height: 43, flexDirection: 'row', alignItems: 'center', gap: 9, borderWidth: 1, borderColor: colors.border, borderRadius: 8, backgroundColor: colors.panel, paddingHorizontal: 12 }, input: { flex: 1, color: colors.text, fontSize: 12 },
  summary: { height: 92, marginTop: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.panel },
  summaryValue: { color: colors.text, fontSize: 22, fontWeight: '800', textAlign: 'center' }, summaryLabel: { color: colors.muted, fontSize: 8, marginTop: 5, letterSpacing: 1, textAlign: 'center' }, summaryDivider: { width: 1, height: 44, marginHorizontal: 32, backgroundColor: colors.border },
  sectionTitle: { marginTop: 24, marginBottom: 7, color: colors.muted, fontSize: 9, letterSpacing: 1.5, fontWeight: '800' },
  row: { height: 68, flexDirection: 'row', alignItems: 'center', gap: 11, borderBottomWidth: 1, borderBottomColor: colors.border },
  ecoBadge: { width: 42, height: 42, borderRadius: 9, backgroundColor: '#252C27', alignItems: 'center', justifyContent: 'center' }, ecoText: { color: colors.lime, fontSize: 11, fontWeight: '800' },
  openingName: { color: colors.text, fontSize: 12, fontWeight: '700' }, openingMeta: { color: colors.muted, fontSize: 9, marginTop: 4 },
  noResults: { color: colors.muted, fontSize: 11, textAlign: 'center', marginTop: 30 },
});
