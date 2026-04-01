import React from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { Text } from '../atoms';
import { useTheme } from '../../../theme/theme-provider';
import { InsuranceType } from '../../../types';

export interface InsuranceTypeCardProps {
  type: InsuranceType;
  icon?: React.ReactNode;
  onPress?: () => void;
  selected?: boolean;
  style?: ViewStyle;
}

export function InsuranceTypeCard({ type, icon, onPress, selected = false, style }: InsuranceTypeCardProps) {
  const { theme } = useTheme();

  const getTypeColor = (insuranceType: InsuranceType) => {
    switch (insuranceType) {
      case InsuranceType.HEALTH:
        return theme.colors.insurance.health;
      case InsuranceType.CAR:
        return theme.colors.insurance.car;
      case InsuranceType.TRAVEL:
        return theme.colors.insurance.travel;
      case InsuranceType.LIFE:
        return theme.colors.insurance.life;
      default:
        return theme.colors.primary[600];
    }
  };

  const getTypeLabel = (insuranceType: InsuranceType) => {
    switch (insuranceType) {
      case InsuranceType.HEALTH:
        return 'Health Insurance';
      case InsuranceType.CAR:
        return 'Car Insurance';
      case InsuranceType.TRAVEL:
        return 'Travel Insurance';
      case InsuranceType.LIFE:
        return 'Life Insurance';
      default:
        return insuranceType;
    }
  };

  const typeColor = getTypeColor(type);

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress}
      style={[
        {
          backgroundColor: selected ? typeColor + '10' : theme.colors.neutral[0],
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing[4],
          borderWidth: 2,
          borderColor: selected ? typeColor : theme.colors.neutral[200],
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 120,
          ...theme.shadows.sm,
        },
        style,
      ]}
      activeOpacity={0.7}
    >
      {icon && (
        <View style={{ marginBottom: theme.spacing[2] }}>
          {icon}
        </View>
      )}

      <Text
        variant="body"
        weight="semibold"
        center
        style={{ color: selected ? typeColor : theme.colors.neutral[900] }}
      >
        {getTypeLabel(type)}
      </Text>
    </TouchableOpacity>
  );
}
