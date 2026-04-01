import React from 'react';
import { View, TouchableOpacity, ViewStyle } from 'react-native';
import { Text, Avatar } from '../atoms';
import { useTheme } from '../../../theme/theme-provider';

export interface HeaderProps {
  title?: string;
  subtitle?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onLeftPress?: () => void;
  onRightPress?: () => void;
  showAvatar?: boolean;
  avatarName?: string;
  avatarSource?: any;
  style?: ViewStyle;
}

export function Header({
  title,
  subtitle,
  leftIcon,
  rightIcon,
  onLeftPress,
  onRightPress,
  showAvatar = false,
  avatarName,
  avatarSource,
  style,
}: HeaderProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: theme.spacing[4],
          paddingVertical: theme.spacing[3],
          backgroundColor: theme.colors.neutral[0],
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.neutral[200],
        },
        style,
      ]}
    >
      {leftIcon && (
        <TouchableOpacity onPress={onLeftPress} disabled={!onLeftPress}>
          {leftIcon}
        </TouchableOpacity>
      )}

      <View style={{ flex: 1, marginHorizontal: theme.spacing[4] }}>
        {title && (
          <Text variant="h4" numberOfLines={1}>
            {title}
          </Text>
        )}
        {subtitle && (
          <Text variant="caption" color="neutral" numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>

      {showAvatar && (
        <TouchableOpacity onPress={onRightPress} disabled={!onRightPress}>
          <Avatar source={avatarSource} name={avatarName} size="sm" />
        </TouchableOpacity>
      )}

      {rightIcon && !showAvatar && (
        <TouchableOpacity onPress={onRightPress} disabled={!onRightPress}>
          {rightIcon}
        </TouchableOpacity>
      )}
    </View>
  );
}
