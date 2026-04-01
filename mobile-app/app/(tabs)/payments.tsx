import React from 'react';
import { ScrollView, View, TouchableOpacity, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function PaymentsScreen() {
  // Mock data - will be replaced with real API data
  const payments = [
    {
      id: '1',
      description: 'Health Insurance Premium - January',
      amount: 299,
      status: 'COMPLETED',
      method: 'CREDIT_CARD',
      paidAt: '2025-01-01',
      transactionId: 'TXN001234567',
    },
    {
      id: '2',
      description: 'Car Insurance Premium - January',
      amount: 150,
      status: 'COMPLETED',
      method: 'DEBIT_CARD',
      paidAt: '2025-01-05',
      transactionId: 'TXN001234568',
    },
    {
      id: '3',
      description: 'Health Insurance Premium - February',
      amount: 299,
      status: 'PENDING',
      method: 'CREDIT_CARD',
      paidAt: null,
      transactionId: null,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return { bg: '#E8F5E9', text: '#388E3C' };
      case 'PENDING':
        return { bg: '#FFF3E0', text: '#F57C00' };
      case 'FAILED':
        return { bg: '#FFEBEE', text: '#D32F2F' };
      default:
        return { bg: '#F5F5F5', text: '#757575' };
    }
  };

  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case 'CREDIT_CARD':
        return 'Credit Card';
      case 'DEBIT_CARD':
        return 'Debit Card';
      case 'BANK_TRANSFER':
        return 'Bank Transfer';
      case 'MOBILE_MONEY':
        return 'Mobile Money';
      default:
        return method;
    }
  };

  const totalPaid = payments
    .filter((p) => p.status === 'COMPLETED')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Payments</ThemedText>
      </ThemedView>

      {/* Summary Card */}
      <ThemedView style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <ThemedText style={styles.summaryLabel}>Total Paid This Month</ThemedText>
          <ThemedText type="title" style={styles.summaryAmount}>
            ${totalPaid}
          </ThemedText>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryStats}>
          <View>
            <ThemedText style={styles.statLabel}>Completed</ThemedText>
            <ThemedText type="defaultSemiBold">
              {payments.filter((p) => p.status === 'COMPLETED').length}
            </ThemedText>
          </View>
          <View>
            <ThemedText style={styles.statLabel}>Pending</ThemedText>
            <ThemedText type="defaultSemiBold">
              {payments.filter((p) => p.status === 'PENDING').length}
            </ThemedText>
          </View>
        </View>
      </ThemedView>

      {/* Payment History */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Payment History
        </ThemedText>
      </ThemedView>

      <View style={styles.list}>
        {payments.map((payment) => {
          const statusColors = getStatusColor(payment.status);
          return (
            <TouchableOpacity key={payment.id} style={styles.paymentCard}>
              <View style={styles.paymentHeader}>
                <View style={styles.paymentInfo}>
                  <ThemedText type="defaultSemiBold" style={styles.paymentAmount}>
                    ${payment.amount}
                  </ThemedText>
                  <ThemedText style={styles.paymentDescription}>
                    {payment.description}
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
                    {payment.status}
                  </ThemedText>
                </View>
              </View>

              <View style={styles.paymentDetails}>
                <View style={styles.detailRow}>
                  <ThemedText style={styles.detailLabel}>Method</ThemedText>
                  <ThemedText type="defaultSemiBold">
                    {getPaymentMethodLabel(payment.method)}
                  </ThemedText>
                </View>

                {payment.transactionId && (
                  <View style={styles.detailRow}>
                    <ThemedText style={styles.detailLabel}>Transaction ID</ThemedText>
                    <ThemedText style={styles.transactionId}>
                      {payment.transactionId}
                    </ThemedText>
                  </View>
                )}

                <View style={styles.detailRow}>
                  <ThemedText style={styles.detailLabel}>Date</ThemedText>
                  <ThemedText type="defaultSemiBold">
                    {payment.paidAt
                      ? new Date(payment.paidAt).toLocaleDateString()
                      : 'Pending'}
                  </ThemedText>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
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
  },
  summaryCard: {
    margin: 16,
    padding: 20,
    backgroundColor: '#2196F3',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  summaryRow: {
    marginBottom: 16,
  },
  summaryLabel: {
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 8,
  },
  summaryAmount: {
    color: '#FFFFFF',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#FFFFFF',
    opacity: 0.2,
    marginBottom: 16,
  },
  summaryStats: {
    flexDirection: 'row',
    gap: 32,
  },
  statLabel: {
    color: '#FFFFFF',
    opacity: 0.9,
    fontSize: 12,
    marginBottom: 4,
  },
  section: {
    padding: 16,
    paddingBottom: 8,
  },
  sectionTitle: {
    marginBottom: 0,
  },
  list: {
    padding: 16,
    paddingTop: 8,
  },
  paymentCard: {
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
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentAmount: {
    fontSize: 20,
    marginBottom: 4,
  },
  paymentDescription: {
    opacity: 0.7,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    height: 24,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  paymentDetails: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailLabel: {
    opacity: 0.6,
    fontSize: 14,
  },
  transactionId: {
    fontSize: 12,
    fontWeight: '500',
  },
});
