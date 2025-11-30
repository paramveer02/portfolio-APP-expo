import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useStore } from '../lib/store';
import { lightTheme, darkTheme, spacing } from '../lib/theme';

interface SectionProps {
  title?: string;
  children: React.ReactNode;
  style?: ViewStyle;
}

export const Section = React.memo<SectionProps>(({ title, children, style }) => {
  const theme = useStore((state) => state.theme);
  const colors = theme === 'light' ? lightTheme : darkTheme;

  return (
    <View style={[styles.container, style]}>
      {title && (
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      )}
      {children}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
});
