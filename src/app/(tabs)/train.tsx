import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { colors } from '../../theme';

const topics = [
  ['Forks', 'Tactical'],
  ['Pins', 'Tactical'],
  ['Rook endgames', 'Endgame'],
  ['Pawn endgames', 'Endgame'],
  ['King safety', 'Positional'],
];

export default function TrainScreen() {
  const [started, setStarted] = useState(false);
  return (
    <Screen>
      <View style={styles.header}><View><Text style={styles.eyebrow}>PERSONALIZED PROGRAM</Text><Text style={styles.title}>Weakness Trainer</Text></View><View style={styles.xp}><Text style={styles.xpText}>0 XP</Text></View></View>
      <View style={styles.progressCard}>
        <View style={styles.progressTop}><View><Text style={styles.cardLabel}>100-Puzzle Program</Text><Text style={styles.progressCopy}>Complete game analysis to build your plan</Text></View><Text style={styles.progressNumber}>0%</Text></View>
        <View style={styles.progressTrack}><View style={[styles.progressFill, { width: '2%' }]} /></View>
      </View>

      <View style={styles.challenge}>
        <View style={styles.challengeIcon}><Ionicons name="calendar-outline" size={18} color={colors.lime} /></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardLabel}>Daily challenge</Text>
          <Text style={styles.progressCopy}>{started ? 'Session active — choose a topic below' : 'Start with a focused 10-minute session'}</Text>
        </View>
        <Pressable style={styles.startButton} onPress={() => setStarted(true)}><Text style={styles.startText}>{started ? 'READY' : 'START'}</Text></Pressable>
      </View>

      <Text style={styles.sectionTitle}>TRAINING TOPICS</Text>
      {topics.map(([topic, category], index) => (
        <Pressable key={topic} onPress={() => setStarted(true)} style={[styles.topicRow, index === topics.length - 1 && { borderBottomWidth: 0 }]}>
          <View style={styles.topicIcon}><Ionicons name={index < 2 ? 'bulb-outline' : index < 4 ? 'shield-outline' : 'sparkles-outline'} size={18} color={colors.lime} /></View>
          <View style={{ flex: 1 }}><Text style={styles.topicName}>{topic}</Text><Text style={styles.topicMeta}>{category}</Text></View>
          <Ionicons name="chevron-forward" size={17} color={colors.muted} />
        </Pressable>
      ))}

      <View style={styles.streakCard}>
        <View><Text style={styles.cardLabel}>CONSECUTIVE DAYS</Text><Text style={styles.streakNumber}>0</Text></View>
        <View style={styles.weekDots}>{[0, 1, 2, 3, 4, 5, 6].map(day => <View key={day} style={[styles.dayDot, day === 0 && styles.todayDot]} />)}</View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { height: 78, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { color: colors.muted, fontSize: 9, letterSpacing: 1.5, fontWeight: '800' },
  title: { marginTop: 3, color: colors.text, fontSize: 24, fontWeight: '800' },
  xp: { height: 27, justifyContent: 'center', borderWidth: 1, borderColor: '#3D4934', borderRadius: 6, backgroundColor: '#1D251A', paddingHorizontal: 9 },
  xpText: { color: '#BFD2A6', fontSize: 8, fontWeight: '800' },
  progressCard: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.panel, padding: 14 },
  progressTop: { flexDirection: 'row', justifyContent: 'space-between' },
  cardLabel: { color: colors.text, fontSize: 12, fontWeight: '800' },
  progressCopy: { color: colors.muted, fontSize: 10, marginTop: 5 },
  progressNumber: { color: colors.lime, fontSize: 20, fontWeight: '800' },
  progressTrack: { height: 5, marginTop: 15, borderRadius: 3, backgroundColor: '#303731', overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.lime },
  challenge: { minHeight: 70, marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderColor: '#3D4934', borderRadius: 12, backgroundColor: '#1D251A', padding: 11 },
  challengeIcon: { width: 38, height: 38, borderRadius: 9, backgroundColor: '#293326', alignItems: 'center', justifyContent: 'center' },
  startButton: { height: 30, minWidth: 58, borderRadius: 6, backgroundColor: colors.lime, alignItems: 'center', justifyContent: 'center' },
  startText: { color: '#171B15', fontSize: 8, fontWeight: '800' },
  sectionTitle: { marginTop: 24, marginBottom: 7, color: colors.muted, fontSize: 9, letterSpacing: 1.5, fontWeight: '800' },
  topicRow: { height: 62, flexDirection: 'row', alignItems: 'center', gap: 11, borderBottomWidth: 1, borderBottomColor: colors.border },
  topicIcon: { width: 38, height: 38, borderRadius: 9, backgroundColor: colors.panel, alignItems: 'center', justifyContent: 'center' },
  topicName: { color: colors.text, fontSize: 12, fontWeight: '700' },
  topicMeta: { color: colors.muted, fontSize: 9, marginTop: 3 },
  streakCard: { height: 74, marginTop: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.panel, paddingHorizontal: 14 },
  streakNumber: { color: colors.text, fontSize: 22, fontWeight: '800', marginTop: 2 },
  weekDots: { flexDirection: 'row', gap: 5 },
  dayDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: '#3A403C' },
  todayDot: { backgroundColor: colors.lime },
});
