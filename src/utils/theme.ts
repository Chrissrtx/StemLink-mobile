export const colors = {
  primary: {
    50: '#eef2ff',
    100: '#e0e7ff',
    200: '#c7d2fe',
    300: '#a5b4fc',
    500: '#6366f1',
    600: '#4f46e5',
    700: '#4338ca',
    900: '#312e81',
  },
  accent: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    200: '#99f6e4',
    400: '#2dd4bf',
    500: '#14b8a6',
    600: '#0d9488',
    700: '#0f766e',
  },
  neutral: {
    surface: '#ffffff',
    surfaceAlt: '#f6f8fb',
    border: '#e5e9f0',
    text: '#111827',
    muted: '#667085',
    background: '#f8fafc',
  },
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
}

export const typography = {
  fonts: {
    body: 'Manrope_400Regular',
    bodyMedium: 'Manrope_500Medium',
    bodySemibold: 'Manrope_600SemiBold',
    bodyBold: 'Manrope_700Bold',
    heading: 'Outfit_600SemiBold',
    headingBold: 'Outfit_700Bold',
  },
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 30,
  },
}

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
}

export const themeStyles = {
  shadowSm: {
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  shadowMd: {
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 4,
  },
  shadowLg: {
    shadowColor: '#312e81',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 6,
  },
  card: {
    backgroundColor: colors.neutral.surface,
    borderWidth: 1,
    borderColor: colors.neutral.border,
    borderRadius: 20,
    padding: spacing.lg,
  },
}
