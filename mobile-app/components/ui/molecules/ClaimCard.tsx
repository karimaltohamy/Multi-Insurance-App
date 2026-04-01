import React from 'react';
import { View, TouchableOpacity, ViewStyle } from 'react-native';
import { Text, Badge } from '../atoms';
import { useTheme } from '../../../theme/theme-provider';
import { Claim, ClaimStatus } from '../../../types';

export interface ClaimCardProps {
  claim: Claim;
  onPress?: () => void;
  style?: ViewStyle;
}

export function ClaimCard({ claim, onPress, style }: ClaimCardProps) {
  const { theme } = useTheme();

  const getStatusBadgeVariant = (status: ClaimStatus): 'primary' | 'warning' | 'success' | 'error' | 'neutral' => {
    switch (status) {
      case ClaimStatus.SUBMITTED:
        return 'primary';
      case ClaimStatus.UNDER_REVIEW:
        return 'warning';
      case ClaimStatus.APPROVED:
      case ClaimStatus.PAID:
        return 'success';
      case ClaimStatus.REJECTED:
        return 'error';
      default:
        return 'neutral';
    }
  };

  const getStatusText = (status: ClaimStatus): string => {
    switch (status) {
      case ClaimStatus.SUBMITTED:
        return 'Submitted';
      case ClaimStatus.UNDER_REVIEW:
        return 'Under Review';
      case ClaimStatus.APPROVED:
        return 'Approved';
      case ClaimStatus.REJECTED:
        return 'Rejected';
      case ClaimStatus.PAID:
        return 'Paid';
      default:
        return status;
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
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: theme.spacing[2] }}>
        <View style={{ flex: 1 }}>
          <Text variant="h4" style={{ marginBottom: theme.spacing[1] }}>
            Claim #{claim.id.substring(0, 8)}
          </Text>
          <Text variant="caption" color="neutral">
            {new Date(claim.submittedAt).toLocaleDateString()}
          </Text>
        </View>
        <Badge variant={getStatusBadgeVariant(claim.status)} size="sm">
          {getStatusText(claim.status)}
        </Badge>
      </View>

      <Text variant="body" numberOfLines={2} style={{ marginBottom: theme.spacing[3], color: theme.colors.neutral[700] }}>
        {claim.description}
      </Text>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View>
          <Text variant="caption" color="neutral">
            Claim Amount
          </Text>
          <Text variant="body" weight="semibold" color="primary">
            ${claim.amount.toLocaleString()}
          </Text>
        </View>

        {claim.documents && claim.documents.length > 0 && (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text variant="caption" color="neutral">
              {claim.documents.length} document{claim.documents.length > 1 ? 's' : ''}
            </Text>
          </View>
        )}
      </View>

      {claim.status === ClaimStatus.REJECTED && claim.rejectionReason && (
        <View
          style={{
            marginTop: theme.spacing[3],
            padding: theme.spacing[2],
            backgroundColor: theme.colors.error.light + '10',
            borderRadius: theme.borderRadius.sm,
          }}
        >
          <Text variant="caption" color="error">
            Rejection Reason: {claim.rejectionReason}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
