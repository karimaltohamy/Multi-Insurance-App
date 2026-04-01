import React from 'react';
import { View, ViewStyle } from 'react-native';
import { Text } from './Text';
import { useTheme } from '../../../theme/theme-provider';

export type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'neutral';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  style?: ViewStyle;
}

export function Badge({ children, variant = 'primary', size = 'md', style }: BadgeProps) {
  const { theme } = useTheme();

  const getBackgroundColor = () => {
    switch (variant) {
      case 'primary':
        return theme.colors.primary[100];
      case 'secondary':
        return theme.colors.secondary[100];
      case 'success':
        return theme.colors.success.light + '20';
      case 'warning':
        return theme.colors.warning.light + '20';
      case 'error':
        return theme.colors.error.light + '20';
      case 'neutral':
        return theme.colors.neutral[200];
      default:
        return theme.colors.primary[100];
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'primary':
        return theme.colors.primary[700];
      case 'secondary':
        return theme.colors.secondary[700];
      case 'success':
        return theme.colors.success.dark;
      case 'warning':
        return theme.colors.warning.dark;
      case 'error':
        return theme.colors.error.dark;
      case 'neutral':
        return theme.colors.neutral[700];
      default:
        return theme.colors.primary[700];
    }
  };

  const padding = size === 'sm' ? theme.spacing[1] : size === 'md' ? theme.spacing[2] : theme.spacing[3];
  const fontSize = size === 'sm' ? theme.typography.fontSize.xs : size === 'md' ? theme.typography.fontSize.sm : theme.typography.fontSize.base;

  return (
    <View
      style={[
        {
          backgroundColor: getBackgroundColor(),
          paddingHorizontal: padding * 2,
          paddingVertical: padding,
          borderRadius: theme.borderRadius.full,
          alignSelf: 'flex-start',
        },
        style,
      ]}
    >
      <Text
        style={{
          color: getTextColor(),
          fontSize,
          fontWeight: theme.typography.fontWeight.medium,
        }}
      >
        {children}
      </Text>
    </View>
  );
}
