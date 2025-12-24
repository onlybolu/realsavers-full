import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
  useColorScheme,
  Platform,
} from 'react-native';
import {
  TrendingUp,
  Calendar,
  Users,
  DollarSign,
  Plus,
  ArrowRight,
  Clock,
  Award,
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { isIphoneX } from 'react-native-iphone-x-helper';
import useDashboardData from '../../hooks/useDashboardData';

export default function Dashboard() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const colors = isDark ? darkColors : lightColors;
  const safeAreaTop = Platform.OS === 'ios' && isIphoneX() ? 44 : 20;
  const safeAreaBottom = Platform.OS === 'ios' && isIphoneX() ? 34 : 0;

  const { stats, activeCircles, activities, isLoading, isError, refresh, user } = useDashboardData();

  type Circle = {
    id: string;
    name: string;
    totalMembers: number;
    currentRound: number;
    totalRounds: number;
    status: string;
    monthlyContribution: number;
    nextPayout: string;
  };

  const totalSavings = Number(stats?.totalSavings) || 0;
  const lastMonthSavings = Number(stats?.lastMonthSavings) || 0;
  const percentageChange =
    lastMonthSavings > 0 ? ((totalSavings - lastMonthSavings) / lastMonthSavings) * 100 : 0;

  const formatCurrency = (amount: number) => {
    return `₦${new Intl.NumberFormat('en-US', { style: 'decimal', minimumFractionDigits: 0 }).format(amount)}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return isDark ? '#14b8a6' : '#10b981';
      case 'pending':
        return isDark ? '#eab308' : '#f59e0b';
      case 'completed':
        return isDark ? '#64748b' : '#6b7280';
      default:
        return isDark ? '#64748b' : '#6b7280';
    }
  };

  const handleCreateCircle = () => {
    Alert.alert('Create New Circle', 'This will open the circle creation wizard', [
      { text: 'OK', onPress: () => console.log('Create circle') },
    ]);
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={colors.switchLink} />
        <Text style={{ marginTop: 10, color: colors.cardSubtitle }}>Loading dashboard data...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: colors.switchLink }}>Failed to load dashboard data. Please try again.</Text>
        <TouchableOpacity onPress={refresh} style={{ marginTop: 10 }}>
          <Text style={{ color: colors.buttonBackground }}>Tap to retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#0a0f18', '#1c2a42'] : ['#8a2be2', '#00bfff']}
        style={[styles.headerGradient, { paddingTop: safeAreaTop + 20 }]}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={[styles.welcomeText, { color: colors.headerTitle }]}>
              Welcome back, {user?.name || 'User'}!
            </Text>
            <Text style={[styles.userText, { color: colors.headerSubtitle }]}>Your savings are growing.</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={[styles.scrollView, { paddingTop: styles.headerGradient.height }]}
        contentContainerStyle={{ paddingBottom: safeAreaBottom }}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refresh} tintColor={isDark ? '#e0e0e0' : '#111827'} />}
      >
        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          {/* Total Savings Card */}
          <View style={[styles.statCardFullWidth, { backgroundColor: colors.buttonBackground }]}>
            <View style={styles.statHeader}>
              <TrendingUp size={24} color={colors.buttonText} />
              <Text style={[styles.primaryStatLabel, { color: colors.buttonText }]}>Total Savings</Text>
            </View>
            <Text style={[styles.primaryStatValue, { color: colors.buttonText }]}>
              {formatCurrency(stats?.totalSavings || 0)}
            </Text>
            <Text style={[styles.primaryStatSubtext, { color: colors.buttonText }]}>
              {percentageChange >= 0 ? `+${percentageChange.toFixed(2)}% from last month` : `${percentageChange.toFixed(2)}% from last month`}
            </Text>
          </View>

          {/* Other Stats */}
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
              <View style={styles.statHeader}>
                <Calendar size={20} color={isDark ? '#00bfff' : '#2563eb'} />
                <Text style={[styles.statLabel, { color: colors.cardSubtitle }]}>Monthly</Text>
              </View>
              <Text style={[styles.statValue, { color: colors.cardTitle }]}>{formatCurrency(stats?.monthlyContributions || 0)}</Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
              <View style={styles.statHeader}>
                <DollarSign size={20} color={isDark ? '#00bfff' : '#059669'} />
                <Text style={[styles.statLabel, { color: colors.cardSubtitle }]}>Next Payout</Text>
              </View>
              <Text style={[styles.statValue, { color: colors.cardTitle }]}>{formatCurrency(stats?.nextPayout || 0)}</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
              <View style={styles.statHeader}>
                <Users size={20} color={isDark ? '#00bfff' : '#dc2626'} />
                <Text style={[styles.statLabel, { color: colors.cardSubtitle }]}>Active Circles</Text>
              </View>
              <Text style={[styles.statValue, { color: colors.cardTitle }]}>{stats?.activeCircles || 0}</Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
              <View style={styles.statHeader}>
                <Award size={20} color={isDark ? '#00bfff' : '#7c3aed'} />
                <Text style={[styles.statLabel, { color: colors.cardSubtitle }]}>Completed</Text>
              </View>
              <Text style={[styles.statValue, { color: colors.cardTitle }]}>{stats?.completedRounds || 0}</Text>
            </View>
          </View>

          {/* Circles */}
          {activeCircles.map((circle: Circle) => (
            <View key={circle.id} style={[styles.circleCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
              <View style={styles.circleHeader}>
                <View>
                  <Text style={[styles.circleName, { color: colors.cardTitle }]}>{circle.name}</Text>
                  <Text style={[styles.circleMembers, { color: colors.cardSubtitle }]}>
                    {circle.totalMembers} members • Round {circle.currentRound}/{circle.totalRounds}
                  </Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(circle.status) }]}>
                  <Text style={[styles.statusText, { color: colors.buttonText }]}>{circle.status}</Text>
                </View>
              </View>

              <View style={styles.circleStats}>
                <View style={styles.circleStat}>
                  <Text style={[styles.circleStatLabel, { color: colors.cardSubtitle }]}>Monthly Contribution</Text>
                  <Text style={[styles.circleStatValue, { color: colors.cardTitle }]}>{formatCurrency(circle.monthlyContribution)}</Text>
                </View>

                <View style={styles.circleStat}>
                  <Text style={[styles.circleStatLabel, { color: colors.cardSubtitle }]}>Next Payout</Text>
                  <View style={styles.payoutInfo}>
                    <Clock size={16} color={colors.cardSubtitle} />
                    <Text style={[styles.circleStatValue, { color: colors.cardTitle }]}>{formatDate(circle.nextPayout)}</Text>
                  </View>
                </View>
              </View>

              <TouchableOpacity style={[styles.circleAction, { backgroundColor: colors.inputBackground }]}>
                <Text style={[styles.circleActionText, { color: colors.switchLink }]}>View Details</Text>
                <ArrowRight size={16} color={colors.switchLink} />
              </TouchableOpacity>
            </View>
          ))}

          {/* Recent Activity */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.cardTitle }]}>Recent Activity</Text>
            </View>

            {activities?.length ? (
              activities.map((activity) => (
                <View
                  key={activity.$id}
                  style={[styles.activityCard, { backgroundColor: colors.cardBackground, borderLeftColor: colors.switchLink }]}
                >
                  <Text style={[styles.activityText, { color: colors.cardTitle }]}>{activity.message}</Text>
                  <Text style={[styles.activityTime, { color: colors.cardSubtitle }]}>
                    {formatDate(activity.$createdAt)}
                  </Text>
                </View>
              ))
            ) : (
              <Text style={{ color: colors.cardSubtitle, fontStyle: 'italic' }}>No recent activity</Text>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// Dark theme color palette
const darkColors = {
  background: '#0a0f18',
  headerTitle: '#e0e0e0',
  headerSubtitle: 'rgba(255, 255, 255, 0.6)',
  cardBackground: 'rgba(255, 255, 255, 0.08)',
  cardBorder: 'rgba(255, 255, 255, 0.1)',
  cardTitle: '#e0e0e0',
  cardSubtitle: '#aaaaaa',
  inputPlaceholder: '#6a6a6a',
  inputBackground: 'rgba(255, 255, 255, 0.05)',
  inputBorder: 'rgba(255, 255, 255, 0.15)',
  inputText: '#e0e0e0',
  buttonBackground: '#00bfff',
  buttonText: 'black',
  switchText: '#aaaaaa',
  switchLink: '#00bfff',
  footerText: '#6a6a6a',
};

// Light theme color palette
const lightColors = {
  background: '#f0f2f5',
  headerTitle: 'white',
  headerSubtitle: 'rgba(255, 255, 255, 0.8)',
  cardBackground: 'white',
  cardBorder: '#e5e7eb',
  cardTitle: '#374151',
  cardSubtitle: '#6b7280',
  inputPlaceholder: '#9ca3af',
  inputBackground: '#f9fafb',
  inputBorder: '#e5e7eb',
  inputText: '#374151',
  buttonBackground: '#6a0dad',
  buttonText: 'white',
  switchText: '#6b7280',
  switchLink: '#6a0dad',
  footerText: '#9ca3af',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 30,
  },
  scrollView: {
    flex: 1,
  },
  headerGradient: {
    height: 180,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    zIndex: 1,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 0,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  userText: {
    fontSize: 16,
    marginTop: 4,
  },
  statsContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
  },
  statCard: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    width: '47%',
    borderWidth: 1,
  },
  statCardFullWidth: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    width: '100%',
    borderWidth: 1,
  },
  statHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  statLabel: { fontSize: 14, marginLeft: 8, fontWeight: '500' },
  primaryStatLabel: { fontSize: 14, marginLeft: 8, fontWeight: '500' },
  statValue: { fontSize: 24, fontWeight: 'bold' },
  primaryStatValue: { fontSize: 32, fontWeight: 'bold' },
  primaryStatSubtext: { fontSize: 14, marginTop: 4 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  circleCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
  },
  circleHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  circleName: { fontSize: 18, fontWeight: 'bold' },
  circleMembers: { fontSize: 14 },
  statusBadge: { borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4 },
  statusText: { fontSize: 12, fontWeight: '600' },
  circleStats: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  circleStat: { flex: 1 },
  circleStatLabel: { fontSize: 12, marginBottom: 4 },
  circleStatValue: { fontSize: 16, fontWeight: 'bold' },
  payoutInfo: { flexDirection: 'row', alignItems: 'center' },
  circleAction: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10, borderRadius: 10 },
  circleActionText: { fontWeight: '600' },
  section: { marginTop: 20 },
  sectionHeader: { marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold' },
  activityCard: { borderLeftWidth: 4, borderRadius: 8, padding: 12, marginBottom: 10 },
  activityText: { fontSize: 14 },
  activityTime: { fontSize: 12, marginTop: 2 },
});
