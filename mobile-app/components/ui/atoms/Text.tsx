import React from 'react';
import { Text as RNText, TextProps as RNTextProps, TextStyle } from 'react-native';
import { useTheme } from '../../../theme/theme-provider';

export type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'label';
export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold';
export type TextColor = 'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'error' | 'white';

export interface CustomTextProps extends RNTextProps {
  variant?: TextVariant;
  weight?: TextWeight;
  color?: TextColor;
  center?: boolean;
}

export function Text({ variant = 'body', weight = 'regular', color = 'neutral', center = false, style, children, ...props }: CustomTextProps) {
  const { theme } = useTheme();

  const getTextStyle = (): TextStyle => {
    let fontSize: number;
    let fontWeight: string;

    // Variant styles
    switch (variant) {
      case 'h1':
        fontSize = theme.typography.fontSize['4xl'];
        fontWeight = theme.typography.fontWeight.bold;
        break;
      case 'h2':
        fontSize = theme.typography.fontSize['3xl'];
        fontWeight = theme.typography.fontWeight.bold;
        break;
      case 'h3':
        fontSize = theme.typography.fontSize['2xl'];
        fontWeight = theme.typography.fontWeight.semibold;
        break;
      case 'h4':
        fontSize = theme.typography.fontSize.xl;
        fontWeight = theme.typography.fontWeight.semibold;
        break;
      case 'caption':
        fontSize = theme.typography.fontSize.xs;
        fontWeight = theme.typography.fontWeight.regular;
        break;
      case 'label':
        fontSize = theme.typography.fontSize.sm;
        fontWeight = theme.typography.fontWeight.medium;
        break;
      default:
        fontSize = theme.typography.fontSize.base;
        fontWeight = theme.typography.fontWeight.regular;
    }

    // Weight override
    if (weight) {
      fontWeight = theme.typography.fontWeight[weight];
    }

    // Color
    let textColor: string;
    switch (color) {
      case 'primary':
        textColor = theme.colors.primary[600];
        break;
      case 'secondary':
        textColor = theme.colors.secondary[600];
        break;
      case 'success':
        textColor = theme.colors.success.main;
        break;
      case 'warning':
        textColor = theme.colors.warning.main;
        break;
      case 'error':
        textColor = theme.colors.error.main;
        break;
      case 'white':
        textColor = theme.colors.neutral[0];
        break;
      default:
        textColor = theme.colors.neutral[900];
    }

    return {
      fontSize,
      fontWeight,
      color: textColor,
      textAlign: center ? 'center' : 'left',
    } as TextStyle;
  };

  return (
    <RNText style={[getTextStyle(), style]} {...props}>
      {children}
    </RNText>
  );
}
