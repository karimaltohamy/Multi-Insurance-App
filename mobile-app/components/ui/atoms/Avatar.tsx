import React from 'react';
import { View, Image, ViewStyle, ImageSourcePropType } from 'react-native';
import { Text } from './Text';
import { useTheme } from '../../../theme/theme-provider';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps {
  source?: ImageSourcePropType;
  name?: string;
  size?: AvatarSize;
  style?: ViewStyle;
}

export function Avatar({ source, name, size = 'md', style }: AvatarProps) {
  const { theme } = useTheme();

  const sizeMap = {
    sm: 32,
    md: 40,
    lg: 56,
    xl: 72,
  };

  const avatarSize = sizeMap[size];
  const fontSize = size === 'sm' ? theme.typography.fontSize.sm : size === 'md' ? theme.typography.fontSize.base : size === 'lg' ? theme.typography.fontSize.lg : theme.typography.fontSize.xl;

  const getInitials = (name: string) => {
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <View
      style={[
        {
          width: avatarSize,
          height: avatarSize,
          borderRadius: avatarSize / 2,
          backgroundColor: theme.colors.primary[200],
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
        },
        style,
      ]}
    >
      {source ? (
        <Image source={source} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
      ) : (
        <Text
          style={{
            color: theme.colors.primary[700],
            fontSize,
            fontWeight: theme.typography.fontWeight.semibold,
          }}
        >
          {name ? getInitials(name) : '?'}
        </Text>
      )}
    </View>
  );
}
