import React from 'react';
import { View, TouchableOpacity, ViewStyle } from 'react-native';
import { Text, Badge } from '../atoms';
import { useTheme } from '../../../theme/theme-provider';
import { Payment, PaymentStatus, PaymentMethod } from '../../../types';

export interface PaymentCardProps {
  payment: Payment;
  onPress?: () => void;
  style?: ViewStyle;
}

export function PaymentCard({ payment, onPress, style }: PaymentCardProps) {
  const { theme } = useTheme();

  const getStatusBadgeVariant = (status: PaymentStatus): 'success' | 'warning' | 'error' | 'neutral' => {
    switch (status) {
      case PaymentStatus.COMPLETED:
        return 'success';
      case PaymentStatus.PENDING:
        return 'warning';
      case PaymentStatus.FAILED:
        return 'error';
      case PaymentStatus.REFUNDED:
        return 'neutral';
      default:
        return 'neutral';
    }
  };

  const getPaymentMethodLabel = (method: PaymentMethod): string => {
    switch (method) {
      case PaymentMethod.CREDIT_CARD:
        return 'Credit Card';
      case PaymentMethod.DEBIT_CARD:
        return 'Debit Card';
      case PaymentMethod.BANK_TRANSFER:
        return 'Bank Transfer';
      case PaymentMethod.MOBILE_MONEY:
        return 'Mobile Money';
      default:
        return method;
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
          borderWidth: 1,
          borderColor: theme.colors.neutral[200],
          ...theme.shadows.sm,
        },
        style,
      ]}
      activeOpacity={0.7}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: theme.spacing[3] }}>
        <View style={{ flex: 1 }}>
          <Text variant="h4" style={{ marginBottom: theme.spacing[1] }}>
            ${payment.amount.toLocaleString()}
          </Text>
          <Text variant="caption" color="neutral">
            {payment.description}
          </Text>
        </View>
        <Badge variant={getStatusBadgeVariant(payment.status)} size="sm">
          {payment.status}
        </Badge>
      </View>

      <View style={{ marginBottom: theme.spacing[2] }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: theme.spacing[1] }}>
          <Text variant="caption" color="neutral">
            Payment Method
          </Text>
          <Text variant="body" weight="medium">
            {getPaymentMethodLabel(payment.method)}
          </Text>
        </View>

        {payment.transactionId && (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: theme.spacing[1] }}>
            <Text variant="caption" color="neutral">
              Transaction ID
            </Text>
            <Text variant="caption" weight="medium">
              {payment.transactionId.substring(0, 12)}...
            </Text>
          </View>
        )}

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text variant="caption" color="neutral">
            Date
          </Text>
          <Text variant="body" weight="medium">
            {new Date(payment.paidAt || payment.createdAt).toLocaleDateString()}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
