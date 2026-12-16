import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 70,
          paddingTop: 8,
          paddingBottom: 8,
          backgroundColor: '#151916',
          borderTopColor: '#28312B',
        },
        tabBarActiveTintColor: '#CBEA7B',
        tabBarInactiveTintColor: '#778079',
        tabBarLabelStyle: { fontSize: 10, fontWeight: '700' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Ionicons name="grid-outline" size={size} color={typeof color === 'string' ? color : '#778079'} /> }} />
      <Tabs.Screen name="review" options={{ title: 'Review', tabBarIcon: ({ color, size }) => <Ionicons name="analytics-outline" size={size} color={typeof color === 'string' ? color : '#778079'} /> }} />
      <Tabs.Screen name="train" options={{ title: 'Train', tabBarIcon: ({ color, size }) => <Ionicons name="extension-puzzle-outline" size={size} color={typeof color === 'string' ? color : '#778079'} /> }} />
      <Tabs.Screen name="openings" options={{ title: 'Openings', tabBarIcon: ({ color, size }) => <Ionicons name="git-network-outline" size={size} color={typeof color === 'string' ? color : '#778079'} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, size }) => <Ionicons name="person-circle-outline" size={size} color={typeof color === 'string' ? color : '#778079'} /> }} />
    </Tabs>
  );
}
