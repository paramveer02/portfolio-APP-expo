export const lightTheme = {
  background: '#FFFFFF',
  surface: '#F8FAFC',
  card: '#FDFDFD',
  text: '#0B0B0D',
  textSecondary: '#4B5563',
  primary: '#111827',
  primaryLight: '#1F2937',
  accent: '#E5E7EB',
  border: '#E5E7EB',
  error: '#EF4444',
  success: '#10B981',
  shadow: 'rgba(0, 0, 0, 0.1)',
};

export const darkTheme = {
  background: '#050507',
  surface: '#0B0D12',
  card: '#0F1118',
  text: '#F8FAFC',
  textSecondary: '#9CA3AF',
  primary: '#111827',
  primaryLight: '#1F2937',
  accent: '#1F2937',
  border: '#111827',
  error: '#F87171',
  success: '#34D399',
  shadow: 'rgba(0, 0, 0, 0.32)',
};

export type Theme = typeof lightTheme;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
};
