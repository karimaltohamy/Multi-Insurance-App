import React, { ReactNode } from 'react';
import { QueryProvider } from './QueryProvider';
import { ThemeProvider } from '../theme/theme-provider';

interface AppProvidersProps {
  children: ReactNode;
}

/**
 * Combines all app-level providers
 * Add new providers here to maintain a single provider wrapper
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </QueryProvider>
  );
}
