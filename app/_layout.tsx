import { Stack } from 'expo-router';
import { useStore } from '../lib/store';
import { lightTheme, darkTheme } from '../lib/theme';

export default function Layout() {
  const theme = useStore((state) => state.theme);
  const colors = theme === 'light' ? lightTheme : darkTheme;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="projects/index" />
      <Stack.Screen name="projects/[id]" />
      <Stack.Screen name="about" />
      <Stack.Screen name="contact" />
      <Stack.Screen name="settings" />
    </Stack>
  );
}
