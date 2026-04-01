import React from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const router = useRouter();

  const insuranceTypes = [
    { id: 'health', name: 'Health Insurance', icon: '🏥', color: '#4CAF50' },
    { id: 'car', name: 'Car Insurance', icon: '🚗', color: '#2196F3' },
    { id: 'travel', name: 'Travel Insurance', icon: '✈️', color: '#FF9800' },
    { id: 'life', name: 'Life Insurance', icon: '❤️', color: '#9C27B0' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Welcome Section */}
      <ThemedView style={styles.welcomeSection}>
        <ThemedText type="title" style={styles.welcomeTitle}>
          Welcome to Insurance App
        </ThemedText>
        <ThemedText style={styles.welcomeSubtitle}>
          Protect what matters most with comprehensive insurance coverage
        </ThemedText>
      </ThemedView>

      {/* Quick Actions */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Quick Actions
        </ThemedText>

        <View style={styles.quickActions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.primaryButton]}
            onPress={() => router.push('/(auth)/login')}
          >
            <ThemedText style={styles.primaryButtonText}>Sign In</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.secondaryButton]}
            onPress={() => router.push('/(auth)/register')}
          >
            <ThemedText style={styles.secondaryButtonText}>Sign Up</ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>

      {/* Insurance Types */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Insurance Types
        </ThemedText>

        <View style={styles.insuranceGrid}>
          {insuranceTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[styles.insuranceCard, { borderLeftColor: type.color }]}
              onPress={() => console.log('Selected:', type.name)}
            >
              <ThemedText style={styles.insuranceIcon}>{type.icon}</ThemedText>
              <ThemedText type="defaultSemiBold" style={styles.insuranceName}>
                {type.name}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </ThemedView>

      {/* Features */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Why Choose Us?
        </ThemedText>

        <View style={styles.features}>
          <View style={styles.feature}>
            <ThemedText style={styles.featureIcon}>💳</ThemedText>
            <ThemedText type="defaultSemiBold">Easy Payments</ThemedText>
            <ThemedText style={styles.featureDesc}>Multiple payment options with secure transactions</ThemedText>
          </View>

          <View style={styles.feature}>
            <ThemedText style={styles.featureIcon}>⚡</ThemedText>
            <ThemedText type="defaultSemiBold">Quick Claims</ThemedText>
            <ThemedText style={styles.featureDesc}>Submit and track claims easily from your phone</ThemedText>
          </View>

          <View style={styles.feature}>
            <ThemedText style={styles.featureIcon}>🔔</ThemedText>
            <ThemedText type="defaultSemiBold">Instant Notifications</ThemedText>
            <ThemedText style={styles.featureDesc}>Stay updated on policy renewals and claim status</ThemedText>
          </View>

          <View style={styles.feature}>
            <ThemedText style={styles.featureIcon}>🛡️</ThemedText>
            <ThemedText type="defaultSemiBold">Secure & Reliable</ThemedText>
            <ThemedText style={styles.featureDesc}>Your data is protected with industry-standard security</ThemedText>
          </View>
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  welcomeSection: {
    padding: 24,
    paddingTop: 32,
  },
  welcomeTitle: {
    marginBottom: 12,
  },
  welcomeSubtitle: {
    fontSize: 16,
    opacity: 0.8,
  },
  section: {
    padding: 16,
    marginTop: 8,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#2196F3',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#2196F3',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  secondaryButtonText: {
    color: '#2196F3',
    fontWeight: '600',
    fontSize: 16,
  },
  insuranceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  insuranceCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
  },
  insuranceIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  insuranceName: {
    textAlign: 'center',
  },
  features: {
    gap: 16,
  },
  feature: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  featureDesc: {
    marginTop: 4,
    opacity: 0.7,
  },
});
