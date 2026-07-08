export interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  primary: string;
  success: string;
  danger: string;
  warning: string;
}

export const lightColors: ThemeColors = {
  background: '#FFFFFF',
  surface: '#F3F4F6',
  surfaceAlt: '#E5E7EB',
  border: '#D1D5DB',
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  primary: '#4361EE',
  success: '#2A9D8F',
  danger: '#E63946',
  warning: '#E76F51',
};

export const darkColors: ThemeColors = {
  background: '#0F172A',
  surface: '#1E293B',
  surfaceAlt: '#334155',
  border: '#334155',
  textPrimary: '#F1F5F9',
  textSecondary: '#94A3B8',
  primary: '#818CF8',
  success: '#34D399',
  danger: '#F87171',
  warning: '#FBBF24',
};