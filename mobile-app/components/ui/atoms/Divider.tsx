import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useTheme } from '../../../theme/theme-provider';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  thickness?: number;
  style?: ViewStyle;
}

export function Divider({ orientation = 'horizontal', thickness = 1, style }: DividerProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        {
          backgroundColor: theme.colors.neutral[300],
          ...(orientation === 'horizontal'
            ? { height: thickness, width: '100%' }
            : { width: thickness, height: '100%' }),
        },
        style,
      ]}
    />
  );
}
