import React from 'react';
import { ScrollView, View, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ProfileScreen() {
  const router = useRouter();

  // Mock user data - will be replaced with real auth store
  const user = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phoneNumber: '+1 234 567 8900',
  };

  const menuItems = [
    { icon: '👤', title: 'Edit Profile', action: () => console.log('Edit Profile') },
    { icon: '🔒', title: 'Change Password', action: () => console.log('Change Password') },
    { icon: '🔔', title: 'Notifications', action: () => console.log('Notifications') },
    { icon: '💳', title: 'Payment Methods', action: () => console.log('Payment Methods') },
    { icon: '📄', title: 'Documents', action: () => console.log('Documents') },
    { icon: '❓', title: 'Help & Support', action: () => console.log('Help & Support') },
    { icon: '⚙️', title: 'Settings', action: () => console.log('Settings') },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <ThemedView style={styles.profileHeader}>
        <View style={styles.avatar}>
          <ThemedText style={styles.avatarText}>
            {user.firstName[0]}{user.lastName[0]}
          </ThemedText>
        </View>
        <ThemedText type="title" style={styles.name}>
          {user.firstName} {user.lastName}
        </ThemedText>
        <ThemedText style={styles.email}>{user.email}</ThemedText>
        {user.phoneNumber && (
          <ThemedText style={styles.phone}>{user.phoneNumber}</ThemedText>
        )}
      </ThemedView>

      {/* Quick Stats */}
      <View style={styles.stats}>
        <View style={styles.statCard}>
          <ThemedText type="title" style={styles.statNumber}>
            2
          </ThemedText>
          <ThemedText style={styles.statLabel}>Active Policies</ThemedText>
        </View>
        <View style={styles.statCard}>
          <ThemedText type="title" style={styles.statNumber}>
            3
          </ThemedText>
          <ThemedText style={styles.statLabel}>Total Claims</ThemedText>
        </View>
      </View>

      {/* Menu Items */}
      <ThemedView style={styles.menuSection}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Account
        </ThemedText>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={item.action}
          >
            <View style={styles.menuItemLeft}>
              <ThemedText style={styles.menuIcon}>{item.icon}</ThemedText>
              <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
            </View>
            <ThemedText style={styles.menuArrow}>›</ThemedText>
          </TouchableOpacity>
        ))}
      </ThemedView>

      {/* App Info */}
      <ThemedView style={styles.appInfo}>
        <ThemedText style={styles.appInfoText}>Version 1.0.0</ThemedText>
        <ThemedText style={styles.appInfoText}>© 2025 Insurance App</ThemedText>
      </ThemedView>

      {/* Logout Button */}
      <View style={styles.logoutSection}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => {
            console.log('Logout');
            router.replace('/(auth)/login');
          }}
        >
          <ThemedText style={styles.logoutText}>Logout</ThemedText>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileHeader: {
    alignItems: 'center',
    padding: 24,
    paddingTop: 32,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
  },
  name: {
    marginBottom: 8,
  },
  email: {
    opacity: 0.7,
    marginBottom: 4,
  },
  phone: {
    opacity: 0.7,
  },
  stats: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    color: '#2196F3',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
  },
  menuSection: {
    padding: 16,
    marginTop: 8,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuIcon: {
    fontSize: 24,
  },
  menuArrow: {
    fontSize: 24,
    opacity: 0.5,
  },
  appInfo: {
    alignItems: 'center',
    padding: 24,
    gap: 4,
  },
  appInfoText: {
    fontSize: 12,
    opacity: 0.5,
  },
  logoutSection: {
    padding: 16,
    paddingBottom: 32,
  },
  logoutButton: {
    backgroundColor: '#F44336',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  logoutText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
});
