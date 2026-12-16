import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../components/Screen';
import { colors } from '../../theme';

export default function ProfileScreen() {
  const [dark, setDark] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [coordinates, setCoordinates] = useState(true);
  return (
    <Screen>
      <View style={styles.header}><View><Text style={styles.eyebrow}>ACCOUNT</Text><Text style={styles.title}>Profile & Settings</Text></View></View>
      <View style={styles.profileCard}>
        <View style={styles.avatar}><Text style={styles.avatarText}>P</Text></View>
        <View style={{ flex: 1 }}><Text style={styles.profileName}>Local player</Text><Text style={styles.profileMeta}>Chess.com not connected</Text></View>
        <Pressable style={styles.editButton} onPress={() => Alert.alert('Local profile', 'Sign in and persistent account data are available through the API.')}><Text style={styles.editText}>EDIT</Text></Pressable>
      </View>

      <Text style={styles.sectionTitle}>APPEARANCE</Text>
      <View style={styles.settingRow}><Ionicons name="moon-outline" size={18} color={colors.muted} /><Text style={styles.settingName}>Dark mode</Text><Switch value={dark} onValueChange={setDark} trackColor={{ true: '#66844A', false: '#3B403D' }} thumbColor={dark ? colors.lime : '#9DA59F'} /></View>

      <Text style={styles.sectionTitle}>GAME</Text>
      <View style={styles.settingRow}><Ionicons name="grid-outline" size={18} color={colors.muted} /><Text style={styles.settingName}>Board coordinates</Text><Switch value={coordinates} onValueChange={setCoordinates} trackColor={{ true: '#66844A', false: '#3B403D' }} thumbColor={coordinates ? colors.lime : '#9DA59F'} /></View>

      <Text style={styles.sectionTitle}>NOTIFICATIONS</Text>
      <View style={styles.settingRow}><Ionicons name="notifications-outline" size={18} color={colors.muted} /><Text style={styles.settingName}>Daily training reminders</Text><Switch value={notifications} onValueChange={setNotifications} trackColor={{ true: '#66844A', false: '#3B403D' }} thumbColor={notifications ? colors.lime : '#9DA59F'} /></View>

      <Pressable style={styles.resetButton} onPress={() => { setDark(true); setNotifications(true); setCoordinates(true); Alert.alert('Preferences reset', 'Default settings restored.'); }}>
        <Ionicons name="refresh-outline" size={16} color={colors.red} /><Text style={styles.resetText}>RESET TO DEFAULT</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { height: 78, justifyContent: 'center' }, eyebrow: { color: colors.muted, fontSize: 9, letterSpacing: 1.5, fontWeight: '800' }, title: { marginTop: 3, color: colors.text, fontSize: 24, fontWeight: '800' },
  profileCard: { height: 76, flexDirection: 'row', alignItems: 'center', gap: 11, borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.panel, paddingHorizontal: 12 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.limeDark, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: colors.lime, fontSize: 18, fontWeight: '800' },
  profileName: { color: colors.text, fontSize: 13, fontWeight: '800' }, profileMeta: { color: colors.muted, fontSize: 9, marginTop: 4 }, editButton: { height: 27, borderWidth: 1, borderColor: colors.border, borderRadius: 6, paddingHorizontal: 9, alignItems: 'center', justifyContent: 'center' }, editText: { color: colors.muted, fontSize: 8, fontWeight: '800' },
  sectionTitle: { marginTop: 23, marginBottom: 7, color: colors.muted, fontSize: 9, letterSpacing: 1.5, fontWeight: '800' },
  settingRow: { height: 56, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderBottomColor: colors.border }, settingName: { flex: 1, color: colors.text, fontSize: 12, fontWeight: '600' },
  resetButton: { height: 44, marginTop: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, borderWidth: 1, borderColor: '#59413C', borderRadius: 8 }, resetText: { color: colors.red, fontSize: 9, fontWeight: '800', letterSpacing: 1 },
});
