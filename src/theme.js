// EduCoach AI — Design Tokens & Theme
// Centralized design system for consistent, maintainable styling

export const COLORS = {
  // Primary Palette — Indigo/Violet
  primary: '#4F46E5',
  primaryDark: '#3730A3',
  primaryLight: '#EEF2FF',
  primaryBorder: '#C7D2FE',

  // Secondary — Teal accent
  secondary: '#0EA5E9',
  secondaryLight: '#E0F2FE',

  // Semantic
  success: '#10B981',
  successLight: '#D1FAE5',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  error: '#EF4444',
  errorLight: '#FEE2E2',

  // Hint specific
  hintOrange: '#F97316',
  hintBlue: '#3B82F6',

  // Neutrals
  background: '#F8F9FC',
  surface: '#FFFFFF',
  surfaceElevated: '#F1F5F9',

  // Text
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textTertiary: '#94A3B8',
  textDisabled: '#CBD5E1',

  // Borders
  border: '#E2E8F0',
  borderLight: '#F1F5F9',

  // Progress track
  trackBg: '#E2E8F0',

  // Tab bar
  tabActive: '#4F46E5',
  tabInactive: '#94A3B8',
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',
};

export const RADIUS = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 20,
  xxl: 28,
  full: 999,
};

export const SHADOWS = {
  card: {
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  soft: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  elevated: {
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const AMD_FOOTER_TEXT =
  'Designed for scalable AI inference using AMD Ryzen™ AI APUs and AMD Instinct™ GPUs, powered by the ROCm™ platform.';