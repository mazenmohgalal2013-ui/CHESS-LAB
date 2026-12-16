import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { colors } from '../../theme';

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <View style={styles.stat}>
      <Text style={[styles.statValue, accent && { color: colors.lime }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function Dashboard() {
  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>CHESS LAB</Text>
          <Text style={styles.title}>Good morning</Text>
        </View>
        <Pressable onPress={() => router.push('/(tabs)/profile')} style={styles.avatar}><Text style={styles.avatarText}>P</Text></Pressable>
      </View>

      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <View style={styles.ratingBlock}><Text style={styles.rating}>—</Text><Text style={styles.ratingLabel}>CURRENT RATING</Text></View>
          <View style={styles.liveBadge}><View style={styles.liveDot} /><Text style={styles.liveText}>OFFLINE MODE</Text></View>
        </View>
        <View style={styles.chart} />
        <View style={styles.statsRow}>
          <Stat label="WINS" value="—" />
          <Stat label="LOSSES" value="—" />
          <Stat label="ACCURACY" value="—" accent />
        </View>
      </View>

      <Text style={styles.sectionTitle}>TRAINING</Text>
      <View style={styles.trainingGrid}>
        <Pressable style={styles.dailyCard} onPress={() => router.push('/(tabs)/train')}>
          <View style={styles.cardIcon}><Ionicons name="trophy-outline" size={18} color={colors.lime} /></View>
          <Text style={styles.cardTitle}>Daily challenge</Text>
          <Text style={styles.cardCopy}>Build your streak with one verified position</Text>
          <Text style={styles.cardAction}>START →</Text>
        </Pressable>
        <Pressable style={styles.planCard} onPress={() => router.push('/(tabs)/train')}>
          <View style={styles.cardIcon}><Ionicons name="flash-outline" size={18} color="#F1C76B" /></View>
          <Text style={styles.cardTitle}>Personal plan</Text>
          <Text style={styles.cardCopy}>Analyze games to unlock training</Text>
          <Text style={styles.cardAction}>BUILD PLAN →</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>RECENT ACTIVITY</Text>
      <Pressable style={styles.emptyActivity} onPress={() => router.push('/(tabs)/review')}>
        <View style={styles.emptyIcon}><Ionicons name="analytics-outline" size={22} color={colors.muted} /></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>No reviewed games yet</Text>
          <Text style={styles.cardCopy}>Connect your public Chess.com profile</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.muted} />
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { height: 78, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { color: colors.muted, fontSize: 9, fontWeight: '800', letterSpacing: 1.5 },
  title: { marginTop: 3, color: colors.text, fontSize: 24, fontWeight: '800' },
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: colors.limeDark, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.lime, fontWeight: '800' },
  hero: { borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.panel, overflow: 'hidden', padding: 16 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  ratingBlock: {}, rating: { color: colors.text, fontSize: 30, fontWeight: '800' }, ratingLabel: { color: colors.muted, fontSize: 8, letterSpacing: 1.1, marginTop: 3 },
  liveBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderColor: colors.border, borderRadius: 6, paddingHorizontal: 8, height: 25 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.yellow }, liveText: { color: colors.muted, fontSize: 8, fontWeight: '700' },
  chart: { height: 92, marginTop: 12, borderBottomWidth: 1, borderBottomColor: colors.border, backgroundColor: '#1B211D' },
  statsRow: { flexDirection: 'row', marginTop: 12 }, stat: { flex: 1, borderRightWidth: 1, borderRightColor: colors.border, alignItems: 'center' }, statValue: { color: colors.text, fontSize: 16, fontWeight: '800' }, statLabel: { color: colors.muted, fontSize: 8, marginTop: 3, letterSpacing: 1 },
  sectionTitle: { marginTop: 24, marginBottom: 10, color: colors.muted, fontSize: 9, letterSpacing: 1.5, fontWeight: '800' },
  trainingGrid: { flexDirection: 'row', gap: 10 }, dailyCard: { flex: 1, minHeight: 145, borderRadius: 12, borderWidth: 1, borderColor: '#3D4A31', backgroundColor: '#1D251A', padding: 13 }, planCard: { flex: 1, minHeight: 145, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.panel, padding: 13 },
  cardIcon: { width: 30, height: 30, borderRadius: 8, backgroundColor: '#FFFFFF0B', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  cardTitle: { color: colors.text, fontSize: 13, fontWeight: '800' }, cardCopy: { color: colors.muted, fontSize: 10, lineHeight: 15, marginTop: 5 },
  cardAction: { color: colors.lime, fontSize: 8, fontWeight: '800', letterSpacing: 1, marginTop: 10 },
  emptyActivity: { minHeight: 72, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.panel, padding: 12 },
  emptyIcon: { width: 42, height: 42, borderRadius: 10, backgroundColor: '#242A26', alignItems: 'center', justifyContent: 'center' },
});
