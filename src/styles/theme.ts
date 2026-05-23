export const lightTheme = {
  colors: {
    background: '#F6F8FA',
    surface: '#FFFFFF',
    primary: '#6366F1',
    text: '#1F2937',
    textSecondary: '#6B7280',
    income: '#10B981',
    expense: '#EF4444',
    border: '#E5E7EB',
  },
};

export const darkTheme = {
  colors: {
    background: '#111827',
    surface: '#1F2937',
    primary: '#818CF8',
    text: '#F9FAFB',
    textSecondary: '#9CA3AF',
    income: '#34D399',
    expense: '#F87171',
    border: '#374151',
  },
};


export const theme = lightTheme;
export type Theme = typeof lightTheme;