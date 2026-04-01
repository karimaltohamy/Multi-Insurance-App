import React from 'react';
import { ScrollView, View, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function PoliciesScreen() {
  const router = useRouter();

  // Mock data - will be replaced with real API data
  const policies = [
    {
      id: '1',
      name: 'Health Insurance Premium',
      type: 'HEALTH',
      status: 'ACTIVE',
      premium: 299,
      coverage: 50000,
      endDate: '2025-12-31',
      color: '#4CAF50',
    },
    {
      id: '2',
      name: 'Car Insurance Standard',
      type: 'CAR',
      status: 'ACTIVE',
      premium: 150,
      coverage: 30000,
      endDate: '2025-10-15',
      color: '#2196F3',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">My Policies</ThemedText>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => console.log('Browse plans')}
        >
          <ThemedText style={styles.addButtonText}>+ Browse Plans</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <View style={styles.list}>
        {policies.length === 0 ? (
          <ThemedView style={styles.emptyState}>
            <ThemedText type="subtitle" style={styles.emptyTitle}>
              No Policies Yet
            </ThemedText>
            <ThemedText style={styles.emptyText}>
              Browse our insurance plans to get started
            </ThemedText>
          </ThemedView>
        ) : (
          policies.map((policy) => (
            <TouchableOpacity
              key={policy.id}
              style={[styles.policyCard, { borderLeftColor: policy.color }]}
              onPress={() => router.push(`/policies/${policy.id}`)}
            >
              <View style={styles.policyHeader}>
                <View style={styles.policyInfo}>
                  <ThemedText type="defaultSemiBold">{policy.name}</ThemedText>
                  <ThemedText style={styles.policyId}>ID: {policy.id}</ThemedText>
                </View>
                <View style={[styles.statusBadge, styles.statusActive]}>
                  <ThemedText style={styles.statusText}>{policy.status}</ThemedText>
                </View>
              </View>

              <View style={styles.policyDetails}>
                <View style={styles.detailRow}>
                  <ThemedText style={styles.detailLabel}>Coverage</ThemedText>
                  <ThemedText type="defaultSemiBold" style={styles.detailValue}>
                    ${policy.coverage.toLocaleString()}
                  </ThemedText>
                </View>

                <View style={styles.detailRow}>
                  <ThemedText style={styles.detailLabel}>Premium</ThemedText>
                  <ThemedText type="defaultSemiBold">
                    ${policy.premium}/month
                  </ThemedText>
                </View>

                <View style={styles.detailRow}>
                  <ThemedText style={styles.detailLabel}>Valid Until</ThemedText>
                  <ThemedText type="defaultSemiBold">
                    {new Date(policy.endDate).toLocaleDateString()}
                  </ThemedText>
                </View>
              </View>
            </TouchableOpacity>
          ))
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
    gap: 12,
  },
  policyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 12,
  },
  policyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  policyInfo: {
    flex: 1,
  },
  policyId: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusActive: {
    backgroundColor: '#E8F5E9',
  },
  statusText: {
    color: '#388E3C',
    fontSize: 12,
    fontWeight: '600',
  },
  policyDetails: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailLabel: {
    opacity: 0.6,
  },
  detailValue: {
    color: '#2196F3',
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
