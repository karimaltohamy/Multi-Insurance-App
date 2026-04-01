import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../../../theme/theme-provider';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle;
  testID?: string;
}

export function Button({
  children,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
  testID,
}: ButtonProps) {
  const { theme } = useTheme();

  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.borderRadius.base,
      paddingVertical: size === 'sm' ? theme.spacing[2] : size === 'md' ? theme.spacing[3] : theme.spacing[4],
      paddingHorizontal: size === 'sm' ? theme.spacing[4] : size === 'md' ? theme.spacing[6] : theme.spacing[8],
      width: fullWidth ? '100%' : 'auto',
      opacity: disabled || loading ? 0.6 : 1,
    };

    switch (variant) {
      case 'primary':
        return { ...baseStyle, backgroundColor: theme.colors.primary[600] };
      case 'secondary':
        return { ...baseStyle, backgroundColor: theme.colors.secondary[600] };
      case 'outline':
        return {
          ...baseStyle,
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: theme.colors.primary[600],
        };
      case 'ghost':
        return { ...baseStyle, backgroundColor: 'transparent' };
      case 'danger':
        return { ...baseStyle, backgroundColor: theme.colors.error.main };
      default:
        return baseStyle;
    }
  };

  const getTextStyle = (): TextStyle => {
    const baseTextStyle: TextStyle = {
      fontSize: size === 'sm' ? theme.typography.fontSize.sm : size === 'md' ? theme.typography.fontSize.base : theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.semibold,
    };

    switch (variant) {
      case 'primary':
      case 'secondary':
      case 'danger':
        return { ...baseTextStyle, color: theme.colors.neutral[0] };
      case 'outline':
      case 'ghost':
        return { ...baseTextStyle, color: theme.colors.primary[600] };
      default:
        return baseTextStyle;
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[getButtonStyle(), style]}
      activeOpacity={0.7}
      testID={testID}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'outline' || variant === 'ghost' ? theme.colors.primary[600] : theme.colors.neutral[0]} />
      ) : (
        <>
          {leftIcon && <Text style={{ marginRight: theme.spacing[2] }}>{leftIcon}</Text>}
          <Text style={getTextStyle()}>{children}</Text>
          {rightIcon && <Text style={{ marginLeft: theme.spacing[2] }}>{rightIcon}</Text>}
        </>
      )}
    </TouchableOpacity>
  );
}
