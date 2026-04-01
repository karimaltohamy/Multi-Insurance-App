import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';
import { colors, darkColors, typography, spacing, borderRadius, shadows, breakpoints, Theme, ColorScheme } from './tokens';

interface ThemeContextValue {
  theme: Theme;
  colorScheme: ColorScheme;
  toggleColorScheme: () => void;
  setColorScheme: (scheme: ColorScheme) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  initialColorScheme?: ColorScheme;
}

export function ThemeProvider({ children, initialColorScheme }: ThemeProviderProps) {
  const systemColorScheme = useSystemColorScheme();
  const [colorScheme, setColorScheme] = useState<ColorScheme>(
    initialColorScheme || systemColorScheme || 'light'
  );

  // Sync with system color scheme if no initial scheme is provided
  useEffect(() => {
    if (!initialColorScheme && systemColorScheme) {
      setColorScheme(systemColorScheme);
    }
  }, [systemColorScheme, initialColorScheme]);

  const theme: Theme = {
    colors: colorScheme === 'dark' ? darkColors : colors,
    typography,
    spacing,
    borderRadius,
    shadows,
    breakpoints,
    colorScheme,
  };

  const toggleColorScheme = () => {
    setColorScheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const value: ThemeContextValue = {
    theme,
    colorScheme,
    toggleColorScheme,
    setColorScheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

// Convenience hook for accessing theme directly
export function useThemeColors() {
  const { theme } = useTheme();
  return theme.colors;
}

export function useThemeSpacing() {
  const { theme } = useTheme();
  return theme.spacing;
}

export function useThemeTypography() {
  const { theme } = useTheme();
  return theme.typography;
}
