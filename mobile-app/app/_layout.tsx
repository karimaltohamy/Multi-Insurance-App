import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <>
      <Stack>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="policies/[policyId]" options={{ headerShown: true, title: 'Policy Details' }} />
        <Stack.Screen name="claims/[claimId]" options={{ headerShown: true, title: 'Claim Details' }} />
        <Stack.Screen name="notifications/index" options={{ headerShown: true, title: 'Notifications' }} />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}
