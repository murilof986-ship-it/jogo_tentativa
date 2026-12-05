import { Tabs } from 'expo-router';
import { Text } from 'react-native';

const icons: Record<string, string> = {
  index: '🏡',
  farm: '🌱',
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#37834D',
        tabBarInactiveTintColor: '#8D9A89',
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700', marginBottom: 5 },
        tabBarStyle: {
          height: 66,
          paddingTop: 7,
          backgroundColor: '#FFFEF8',
          borderTopColor: '#E8ECDD',
        },
        tabBarIcon: ({ focused }) => (
          <Text style={{ fontSize: 21, opacity: focused ? 1 : 0.65 }}>
            {icons[route.name]}
          </Text>
        ),
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Início' }} />
      <Tabs.Screen name="farm" options={{ title: 'Minha fazenda' }} />
    </Tabs>
  );
}
