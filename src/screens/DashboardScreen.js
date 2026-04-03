import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useDashboardStore, useLeadStore, useInquiryStore, useTransactionStore } from '../context/store';
import { colors, spacing, fontSize, borderRadius } from '../utils/theme';

const StatCard = ({ title, value, subtitle, icon, color }) => (
  <View style={[styles.statCard, { borderLeftColor: color }]}>
    <Text style={styles.statIcon}>{icon}</Text>
    <View style={styles.statContent}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
      {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
    </View>
  </View>
);

export const DashboardScreen = ({ navigation }) => {
  const { stats, isLoading, fetchDashboardStats } = useDashboardStore();
  const { leads, fetchLeads } = useLeadStore();
  const { inquiries, fetchInquiries } = useInquiryStore();
  const { transactions, fetchTransactions } = useTransactionStore();

  useEffect(() => {
    fetchDashboardStats();
    fetchLeads({ status: 'new' });
    fetchInquiries({ status: 'new' });
    fetchTransactions({ status: 'pending' });
  }, []);

  if (isLoading && !stats) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <Text style={styles.headerSubtitle}>Real Estate Broker</Text>
      </View>

      <View style={styles.statsGrid}>
        <StatCard 
          title="Total Properties" 
          value={stats?.totalProperties || 0} 
          icon="🏠"
          color={colors.primary}
        />
        <StatCard 
          title="Active Leads" 
          value={leads.length || 0} 
          subtitle="New inquiries"
          icon="👥"
          color={colors.info}
        />
        <StatCard 
          title="Pending Deals" 
          value={transactions.length || 0} 
          subtitle="In progress"
          icon="💼"
          color={colors.warning}
        />
        <StatCard 
          title="Total Sales" 
          value={`ETB ${((stats?.totalSales || 0) / 1000000).toFixed(1)}M`}
          icon="💰"
          color={colors.success}
        />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
        </View>
        <View style={styles.actionsGrid}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Properties')}
          >
            <Text style={styles.actionIcon}>➕</Text>
            <Text style={styles.actionText}>Add Property</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Leads')}
          >
            <Text style={styles.actionIcon}>📋</Text>
            <Text style={styles.actionText}>Manage Leads</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Transactions')}
          >
            <Text style={styles.actionIcon}>📊</Text>
            <Text style={styles.actionText}>Transactions</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('Commissions')}
          >
            <Text style={styles.actionIcon}>💵</Text>
            <Text style={styles.actionText}>Commissions</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Leads</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Leads')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        {leads.slice(0, 5).map((lead) => (
          <View key={lead._id} style={styles.leadItem}>
            <View style={styles.leadInfo}>
              <Text style={styles.leadName}>{lead.name}</Text>
              <Text style={styles.leadPhone}>{lead.phone}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: colors.info }]}>
              <Text style={styles.statusText}>{lead.status}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Inquiries</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Inquiries')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        {inquiries.slice(0, 5).map((inquiry) => (
          <View key={inquiry._id} style={styles.inquiryItem}>
            <View style={styles.inquiryInfo}>
              <Text style={styles.inquiryName}>{inquiry.name}</Text>
              <Text style={styles.inquiryType}>{inquiry.inquiryType}</Text>
            </View>
            <Text style={styles.inquiryDate}>
              {new Date(inquiry.createdAt).toLocaleDateString()}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  headerTitle: {
    fontSize: fontSize.header,
    fontWeight: 'bold',
    color: colors.textLight,
  },
  headerSubtitle: {
    fontSize: fontSize.md,
    color: colors.textLight,
    opacity: 0.8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: spacing.md,
    gap: spacing.md,
  },
  statCard: {
    width: '47%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statIcon: {
    fontSize: 28,
    marginRight: spacing.sm,
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.text,
  },
  statTitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  statSubtitle: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  section: {
    padding: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.text,
  },
  seeAll: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: '600',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  actionButton: {
    width: '47%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  actionText: {
    fontSize: fontSize.sm,
    color: colors.text,
    fontWeight: '500',
  },
  leadItem: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leadInfo: {
    flex: 1,
  },
  leadName: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  leadPhone: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  statusText: {
    color: colors.textLight,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  inquiryItem: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inquiryInfo: {
    flex: 1,
  },
  inquiryName: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  inquiryType: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textTransform: 'capitalize',
  },
  inquiryDate: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  bottomPadding: {
    height: spacing.xl,
  },
});

export default DashboardScreen;
