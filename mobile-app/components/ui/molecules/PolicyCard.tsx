import React from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Text, Badge } from '../atoms';
import { useTheme } from '../../../theme/theme-provider';
import { Policy, InsuranceType, PolicyStatus } from '../../../types';

export interface PolicyCardProps {
  policy: Policy;
  onPress?: () => void;
  style?: ViewStyle;
}

export function PolicyCard({ policy, onPress, style }: PolicyCardProps) {
  const { theme } = useTheme();

  const getInsuranceTypeColor = (type: InsuranceType) => {
    switch (type) {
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

  const getStatusBadgeVariant = (status: PolicyStatus): 'success' | 'warning' | 'error' | 'neutral' => {
    switch (status) {
      case PolicyStatus.ACTIVE:
        return 'success';
      case PolicyStatus.PENDING:
        return 'warning';
      case PolicyStatus.EXPIRED:
      case PolicyStatus.CANCELLED:
        return 'error';
      default:
        return 'neutral';
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress}
      style={[
        {
          backgroundColor: theme.colors.neutral[0],
          borderRadius: theme.borderRadius.md,
          padding: theme.spacing[4],
          borderLeftWidth: 4,
          borderLeftColor: policy.plan ? getInsuranceTypeColor(policy.plan.type) : theme.colors.primary[600],
          ...theme.shadows.base,
        },
        style,
      ]}
      activeOpacity={0.7}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: theme.spacing[2] }}>
        <View style={{ flex: 1 }}>
          <Text variant="h4" style={{ marginBottom: theme.spacing[1] }}>
            {policy.plan?.name || 'Insurance Policy'}
          </Text>
          <Text variant="caption" color="neutral">
            Policy ID: {policy.id.substring(0, 8)}
          </Text>
        </View>
        <Badge variant={getStatusBadgeVariant(policy.status)} size="sm">
          {policy.status}
        </Badge>
      </View>

      <View style={{ marginTop: theme.spacing[3] }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: theme.spacing[2] }}>
          <Text variant="caption" color="neutral">
            Coverage Amount
          </Text>
          <Text variant="body" weight="semibold" color="primary">
            ${policy.coverageAmount.toLocaleString()}
          </Text>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: theme.spacing[2] }}>
          <Text variant="caption" color="neutral">
            Premium
          </Text>
          <Text variant="body" weight="medium">
            ${policy.premium.toLocaleString()}/month
          </Text>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text variant="caption" color="neutral">
            Valid Until
          </Text>
          <Text variant="body" weight="medium">
            {new Date(policy.endDate).toLocaleDateString()}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
