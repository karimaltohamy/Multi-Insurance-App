import React from 'react';
import { ActivityIndicator, View, ViewStyle } from 'react-native';
import { useTheme } from '../../../theme/theme-provider';

export type LoaderSize = 'small' | 'large';
export type LoaderColor = 'primary' | 'secondary' | 'white' | 'neutral';

export interface LoaderProps {
  size?: LoaderSize;
  color?: LoaderColor;
  style?: ViewStyle;
}

export function Loader({ size = 'small', color = 'primary', style }: LoaderProps) {
  const { theme } = useTheme();

  const getColor = () => {
    switch (color) {
      case 'primary':
        return theme.colors.primary[600];
      case 'secondary':
        return theme.colors.secondary[600];
      case 'white':
        return theme.colors.neutral[0];
      case 'neutral':
        return theme.colors.neutral[600];
      default:
        return theme.colors.primary[600];
    }
  };

  return (
    <View style={[{ justifyContent: 'center', alignItems: 'center' }, style]}>
      <ActivityIndicator size={size} color={getColor()} />
    </View>
  );
}
