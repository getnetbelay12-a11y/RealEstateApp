import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useTransactionStore } from '../context/store';
import { transactionApi } from '../api/client';
import { colors, spacing, fontSize, borderRadius } from '../utils/theme';

const STATUS_COLORS = {
  pending: colors.warning,
  negotiation: colors.info,
  documenting: colors.secondary,
  completed: colors.success,
  cancelled: colors.error,
  failed: colors.error,
};

export const TransactionsScreen = ({ navigation }) => {
  const { transactions, isLoading, fetchTransactions } = useTransactionStore();
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchTransactions({});
  }, []);

  const filteredTransactions = filter === 'all'
    ? transactions
    : transactions.filter(t => t.status === filter);

  const getTotalValue = () => {
    return filteredTransactions.reduce((sum, t) => sum + (t.agreedPrice || 0), 0);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.propertyTitle} numberOfLines={1}>
            {item.propertyId?.title || 'Property'}
          </Text>
          <Text style={styles.type}>
            {item.transactionType} • {item.buyerId ? 'Sale' : 'Deal'}
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[item.status] }]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      <View style={styles.cardBody}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Price:</Text>
          <Text style={styles.detailValue}>ETB {item.agreedPrice?.toLocaleString()}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Commission:</Text>
          <Text style={styles.detailValue}>ETB {item.commission?.toLocaleString() || 0}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Date:</Text>
          <Text style={styles.detailValue}>
            {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A'}
          </Text>
        </View>
      </View>
      <View style={styles.cardFooter}>
        {item.buyerId && (
          <Text style={styles.person}>👤 Buyer: {item.buyerId.firstName}</Text>
        )}
        {item.agentId && (
          <Text style={styles.person}>🏢 Agent: {item.agentId.firstName}</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Transactions</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation.navigate('AddTransaction')}
        >
          <Text style={styles.addButtonText}>+ New</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Total Value</Text>
        <Text style={styles.summaryValue}>ETB {getTotalValue().toLocaleString()}</Text>
        <Text style={styles.summaryCount}>{filteredTransactions.length} transactions</Text>
      </View>

      <View style={styles.filterContainer}>
        {['all', 'pending', 'negotiation', 'documenting', 'completed'].map(status => (
          <TouchableOpacity
            key={status}
            style={[styles.filterButton, filter === status && styles.filterActive]}
            onPress={() => setFilter(status)}
          >
            <Text style={[styles.filterText, filter === status && styles.filterTextActive]}>
              {status === 'all' ? 'All' : status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
      ) : (
        <FlatList
          data={filteredTransactions}
          renderItem={renderItem}
          keyExtractor={item => item._id}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
};

export const CommissionsScreen = ({ navigation }) => {
  const { commissions, isLoading, fetchCommissions } = useTransactionStore();
  const [period, setPeriod] = useState('month');

  useEffect(() => {
    fetchCommissions({});
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.commissionCard}>
      <View style={styles.commissionHeader}>
        <Text style={styles.commissionProperty}>{item.property}</Text>
        <Text style={styles.commissionAmount}>ETB {item.commission?.toLocaleString()}</Text>
      </View>
      <View style={styles.commissionBody}>
        <Text style={styles.commissionAgent}>👤 {item.agent}</Text>
        <Text style={styles.commissionDate}>
          {item.completedAt ? new Date(item.completedAt).toLocaleDateString() : 'N/A'}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Commissions</Text>
      </View>

      <View style={styles.periodSelector}>
        {['week', 'month', 'year', 'all'].map(p => (
          <TouchableOpacity
            key={p}
            style={[styles.periodButton, period === p && styles.periodActive]}
            onPress={() => setPeriod(p)}
          >
            <Text style={[styles.periodText, period === p && styles.periodTextActive]}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {commissions?.summary && (
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Commission</Text>
          <Text style={styles.summaryValue}>
            ETB {commissions.summary.totalCommission?.toLocaleString()}
          </Text>
          <Text style={styles.summaryCount}>
            {commissions.summary.totalTransactions} transactions
          </Text>
        </View>
      )}

      {isLoading ? (
        <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
      ) : (
        <FlatList
          data={commissions?.commissions || []}
          renderItem={renderItem}
          keyExtractor={item => item.transactionId}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surface,
  },
  headerTitle: {
    fontSize: fontSize.title,
    fontWeight: 'bold',
    color: colors.text,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  addButtonText: {
    color: colors.textLight,
    fontWeight: '600',
  },
  summaryCard: {
    backgroundColor: colors.primary,
    margin: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: fontSize.sm,
    color: colors.textLight,
    opacity: 0.8,
  },
  summaryValue: {
    fontSize: fontSize.header,
    fontWeight: 'bold',
    color: colors.textLight,
    marginVertical: spacing.xs,
  },
  summaryCount: {
    fontSize: fontSize.sm,
    color: colors.textLight,
    opacity: 0.8,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    gap: spacing.xs,
  },
  filterButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.round,
    backgroundColor: colors.surface,
  },
  filterActive: {
    backgroundColor: colors.primary,
  },
  filterText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textTransform: 'capitalize',
  },
  filterTextActive: {
    color: colors.textLight,
  },
  periodSelector: {
    flexDirection: 'row',
    padding: spacing.md,
    backgroundColor: colors.surface,
    gap: spacing.sm,
  },
  periodButton: {
    flex: 1,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.background,
    alignItems: 'center',
  },
  periodActive: {
    backgroundColor: colors.primary,
  },
  periodText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textTransform: 'capitalize',
  },
  periodTextActive: {
    color: colors.textLight,
  },
  list: {
    padding: spacing.md,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  propertyTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
    maxWidth: 200,
  },
  type: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textTransform: 'capitalize',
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
  cardBody: {
    gap: spacing.xs,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  detailValue: {
    fontSize: fontSize.sm,
    color: colors.text,
    fontWeight: '500',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  person: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  commissionCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  commissionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  commissionProperty: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  commissionAmount: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.success,
  },
  commissionBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  commissionAgent: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  commissionDate: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
  },
});

export default TransactionsScreen;
