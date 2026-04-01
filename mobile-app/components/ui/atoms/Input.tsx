import React, { useState } from 'react';
import { TextInput, View, Text, StyleSheet, TextInputProps, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../../../theme/theme-provider';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  disabled?: boolean;
}

export function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  disabled = false,
  ...props
}: InputProps) {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const borderColor = error
    ? theme.colors.error.main
    : isFocused
      ? theme.colors.primary[600]
      : theme.colors.neutral[300];

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text
          style={[
            styles.label,
            {
              color: theme.colors.neutral[900],
              fontSize: theme.typography.fontSize.sm,
              fontWeight: theme.typography.fontWeight.medium,
              marginBottom: theme.spacing[1],
            },
          ]}
        >
          {label}
        </Text>
      )}

      <View
        style={[
          styles.inputContainer,
          {
            borderColor,
            borderWidth: 1,
            borderRadius: theme.borderRadius.base,
            paddingHorizontal: theme.spacing[3],
            paddingVertical: theme.spacing[2],
            backgroundColor: disabled ? theme.colors.neutral[100] : theme.colors.neutral[0],
          },
        ]}
      >
        {leftIcon && <View style={[styles.icon, { marginRight: theme.spacing[2] }]}>{leftIcon}</View>}

        <TextInput
          style={[
            styles.input,
            {
              color: theme.colors.neutral[900],
              fontSize: theme.typography.fontSize.base,
            },
            inputStyle,
          ]}
          placeholderTextColor={theme.colors.neutral[500]}
          editable={!disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {rightIcon && <View style={[styles.icon, { marginLeft: theme.spacing[2] }]}>{rightIcon}</View>}
      </View>

      {error && (
        <Text
          style={[
            styles.helperText,
            {
              color: theme.colors.error.main,
              fontSize: theme.typography.fontSize.xs,
              marginTop: theme.spacing[1],
            },
          ]}
        >
          {error}
        </Text>
      )}

      {helperText && !error && (
        <Text
          style={[
            styles.helperText,
            {
              color: theme.colors.neutral[600],
              fontSize: theme.typography.fontSize.xs,
              marginTop: theme.spacing[1],
            },
          ]}
        >
          {helperText}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {},
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
  },
  icon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  helperText: {},
});
