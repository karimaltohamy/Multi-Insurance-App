import React from 'react';
import { ScrollView, View, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ClaimsScreen() {
  const router = useRouter();

  // Mock data - will be replaced with real API data
  const claims = [
    {
      id: '1',
      policyName: 'Health Insurance Premium',
      status: 'UNDER_REVIEW',
      amount: 1500,
      description: 'Medical consultation and prescription',
      submittedAt: '2025-01-15',
      documents: 2,
    },
    {
      id: '2',
      policyName: 'Car Insurance Standard',
      status: 'APPROVED',
      amount: 800,
      description: 'Minor accident repair',
      submittedAt: '2025-01-10',
      documents: 3,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'SUBMITTED':
        return { bg: '#E3F2FD', text: '#1976D2' };
      case 'UNDER_REVIEW':
        return { bg: '#FFF3E0', text: '#F57C00' };
      case 'APPROVED':
        return { bg: '#E8F5E9', text: '#388E3C' };
      case 'REJECTED':
        return { bg: '#FFEBEE', text: '#D32F2F' };
      case 'PAID':
        return { bg: '#E8F5E9', text: '#388E3C' };
      default:
        return { bg: '#F5F5F5', text: '#757575' };
    }
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">My Claims</ThemedText>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => console.log('Submit new claim')}
        >
          <ThemedText style={styles.addButtonText}>+ New Claim</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <View style={styles.list}>
        {claims.length === 0 ? (
          <ThemedView style={styles.emptyState}>
            <ThemedText type="subtitle" style={styles.emptyTitle}>
              No Claims Yet
            </ThemedText>
            <ThemedText style={styles.emptyText}>
              Submit a claim to get started
            </ThemedText>
          </ThemedView>
        ) : (
          claims.map((claim) => {
            const statusColors = getStatusColor(claim.status);
            return (
              <TouchableOpacity
                key={claim.id}
                style={styles.claimCard}
                onPress={() => router.push(`/claims/${claim.id}`)}
              >
                <View style={styles.claimHeader}>
                  <View style={styles.claimInfo}>
                    <ThemedText type="defaultSemiBold">Claim #{claim.id}</ThemedText>
                    <ThemedText style={styles.claimDate}>
                      {new Date(claim.submittedAt).toLocaleDateString()}
                    </ThemedText>
                  </View>
                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: statusColors.bg },
                    ]}
                  >
                    <ThemedText
                      style={[styles.statusText, { color: statusColors.text }]}
                    >
                      {claim.status.replace('_', ' ')}
                    </ThemedText>
                  </View>
                </View>

                <ThemedText style={styles.description} numberOfLines={2}>
                  {claim.description}
                </ThemedText>

                <View style={styles.claimFooter}>
                  <View>
                    <ThemedText style={styles.label}>Claim Amount</ThemedText>
                    <ThemedText type="defaultSemiBold" style={styles.amount}>
                      ${claim.amount.toLocaleString()}
                    </ThemedText>
                  </View>

                  {claim.documents > 0 && (
                    <View style={styles.documents}>
                      <ThemedText style={styles.documentsText}>
                        📎 {claim.documents} document{claim.documents > 1 ? 's' : ''}
                      </ThemedText>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  list: {
    padding: 16,
  },
  claimCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
    marginBottom: 12,
  },
  claimHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  claimInfo: {
    flex: 1,
  },
  claimDate: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  description: {
    marginBottom: 16,
    opacity: 0.8,
  },
  claimFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 4,
  },
  amount: {
    color: '#2196F3',
  },
  documents: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  documentsText: {
    fontSize: 12,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  emptyTitle: {
    marginBottom: 8,
  },
  emptyText: {
    textAlign: 'center',
    opacity: 0.7,
  },
});
