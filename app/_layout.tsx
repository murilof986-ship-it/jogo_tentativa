import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="farm"
          options={{
            orientation: 'landscape',
            gestureEnabled: false,
            fullScreenGestureEnabled: false,
          }}
        />
      </Stack>
    </>
  );
}
