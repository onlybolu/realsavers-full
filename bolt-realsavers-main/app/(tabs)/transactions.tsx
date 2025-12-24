import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StatusBar,
  useColorScheme,
  Platform,
  RefreshControl,
} from 'react-native';
import {
  CircleArrowUp as ArrowUpCircle,
  CircleArrowDown as ArrowDownCircle,
  Calendar,
  Filter,
  TrendingUp,
  DollarSign,
  Users,
  CreditCard,
} from 'lucide-react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { isIphoneX } from 'react-native-iphone-x-helper';

// --- Color palettes moved to the top ---
const darkColors = {
  background: "#0a0f18",
  headerTitle: "#e0e0e0",
  headerSubtitle: "rgba(255, 255, 255, 0.6)",
  cardBackground: "rgba(255, 255, 255, 0.08)",
  cardBorder: "rgba(255, 255, 255, 0.1)",
  cardTitle: "#e0e0e0",
  cardSubtitle: "#aaaaaa",
  inputPlaceholder: "#6a6a6a",
  inputBackground: "rgba(255, 255, 255, 0.05)",
  inputBorder: "rgba(255, 255, 255, 0.15)",
  inputText: "#e0e0e0",
  buttonBackground: "#00bfff",
  buttonText: "black",
  switchText: "#aaaaaa",
  switchLink: "#00bfff",
  footerText: "#6a6a6a",
};

const lightColors = {
  background: "#f0f2f5",
  headerTitle: "white",
  headerSubtitle: "rgba(255, 255, 255, 0.8)",
  cardBackground: "white",
  cardBorder: "#e5e7eb",
  cardTitle: "#374151",
  cardSubtitle: "#6b7280",
  inputPlaceholder: "#9ca3af",
  inputBackground: "#f9fafb",
  inputBorder: "#e5e7eb",
  inputText: "#374151",
  buttonBackground: "#6a0dad",
  buttonText: "white",
  switchText: "#6b7280",
  switchLink: "#6a0dad",
  footerText: "#9ca3af",
};

interface Transaction {
  id: string;
  type: 'contribution' | 'payout' | 'fee';
  amount: number;
  circle: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  description: string;
}

export default function TransactionsWrapper() {
  return (
    <SafeAreaProvider>
      <TransactionsScreen />
    </SafeAreaProvider>
  );
}

function TransactionsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const insets = useSafeAreaInsets();
  const colors = isDark ? darkColors : lightColors;

  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'contribution',
      amount: 2000,
      circle: 'Family Circle',
      date: '2024-01-15',
      status: 'completed',
      description: 'Monthly contribution for January',
    },
    {
      id: '2',
      type: 'payout',
      amount: 20000,
      circle: 'Family Circle',
      date: '2024-01-10',
      status: 'completed',
      description: 'Round 2 payout received',
    },
    {
      id: '3',
      type: 'contribution',
      amount: 2500,
      circle: 'Office Savings',
      date: '2024-01-08',
      status: 'completed',
      description: 'Monthly contribution for January',
    },
    {
      id: '4',
      type: 'fee',
      amount: 50,
      circle: 'Family Circle',
      date: '2024-01-05',
      status: 'completed',
      description: 'Platform service fee',
    },
    {
      id: '5',
      type: 'contribution',
      amount: 500,
      circle: 'Friends Fund',
      date: '2024-01-03',
      status: 'pending',
      description: 'Monthly contribution for January',
    },
    {
      id: '6',
      type: 'payout',
      amount: 25000,
      circle: 'Investment Club',
      date: '2023-12-20',
      status: 'completed',
      description: 'Final round payout received',
    },
    {
      id: '7',
      type: 'contribution',
      amount: 2000,
      circle: 'Family Circle',
      date: '2023-12-15',
      status: 'completed',
      description: 'Monthly contribution for December',
    },
    {
      id: '8',
      type: 'contribution',
      amount: 2500,
      circle: 'Office Savings',
      date: '2023-12-08',
      status: 'failed',
      description: 'Monthly contribution for December',
    },
  ]);
  
  const onRefresh = () => {
    setRefreshing(true);
    // Simulate fetching new data
    setTimeout(() => {
      // In a real app, you would update the 'transactions' state here
      setRefreshing(false);
    }, 1500); // Wait for 1.5 seconds
  };

  const formatCurrency = (amount: number) => {
    const formattedAmount = new Intl.NumberFormat('en-US', {
      style: 'decimal',
      minimumFractionDigits: 0,
    }).format(amount);
    return `₦${formattedAmount}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getTransactionIcon = (type: string) => {
    const iconColor = colors.switchLink;
    switch (type) {
      case 'contribution':
        return <ArrowUpCircle size={24} color={iconColor} />;
      case 'payout':
        return <ArrowDownCircle size={24} color={iconColor} />;
      case 'fee':
        return <CreditCard size={24} color={iconColor} />;
      default:
        return <DollarSign size={24} color={iconColor} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return isDark ? '#14b8a6' : '#10b981';
      case 'pending':
        return isDark ? '#eab308' : '#f59e0b';
      case 'failed':
        return isDark ? '#ef4444' : '#ef4444';
      default:
        return isDark ? '#64748b' : '#6b7280';
    }
  };

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesPeriod = selectedPeriod === 'all' ||
      (selectedPeriod === 'month' && new Date(transaction.date).getMonth() === new Date().getMonth()) ||
      (selectedPeriod === 'year' && new Date(transaction.date).getFullYear() === new Date().getFullYear());
    
    const matchesType = selectedType === 'all' || transaction.type === selectedType;
    
    return matchesPeriod && matchesType;
  });

  const totalContributions = transactions
    .filter(t => t.type === 'contribution' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalPayouts = transactions
    .filter(t => t.type === 'payout' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlyContributions = transactions
    .filter(t => t.type === 'contribution' && 
      t.status === 'completed' && 
      new Date(t.date).getMonth() === new Date().getMonth())
    .reduce((sum, t) => sum + t.amount, 0);

  const renderTransaction = ({ item }: { item: Transaction }) => (
    <View style={[styles.transactionCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
      <View style={styles.transactionHeader}>
        <View style={styles.transactionInfo}>
          <View style={styles.iconContainer}>
            {getTransactionIcon(item.type)}
          </View>
          <View style={styles.transactionDetails}>
            <Text style={[styles.transactionCircle, { color: colors.cardTitle }]}>{item.circle}</Text>
            <Text style={[styles.transactionDescription, { color: colors.cardSubtitle }]}>{item.description}</Text>
            <Text style={[styles.transactionDate, { color: colors.inputPlaceholder }]}>{formatDate(item.date)}</Text>
          </View>
        </View>
        <View style={styles.transactionAmount}>
          <Text style={[
            styles.amountText,
            { color: item.type === 'payout' ? getStatusColor('completed') : (item.type === 'fee' ? getStatusColor('pending') : colors.cardTitle) }
          ]}>
            {item.type === 'payout' ? '+' : '-'}{formatCurrency(item.amount)}
          </Text>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10, paddingBottom: 10 }]}>
        <Text style={[styles.title, { color: colors.cardTitle }]}>Transactions</Text>
        <TouchableOpacity style={[styles.filterButton, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
          <Filter size={20} color={colors.switchLink} />
        </TouchableOpacity>
      </View>

      {/* Summary Stats */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.statsContainer}
        contentContainerStyle={{ paddingHorizontal: 20 }}
      >
        <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
          <View style={styles.statIcon}>
            <TrendingUp size={24} color={colors.switchLink} />
          </View>
          <Text style={[styles.statValue, { color: colors.cardTitle }]}>{formatCurrency(totalContributions)}</Text>
          <Text style={[styles.statLabel, { color: colors.cardSubtitle }]}>Total Contributed</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
          <View style={styles.statIcon}>
            <ArrowDownCircle size={24} color={getStatusColor('completed')} />
          </View>
          <Text style={[styles.statValue, { color: colors.cardTitle }]}>{formatCurrency(totalPayouts)}</Text>
          <Text style={[styles.statLabel, { color: colors.cardSubtitle }]}>Total Received</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
          <View style={styles.statIcon}>
            <Calendar size={24} color={getStatusColor('pending')} />
          </View>
          <Text style={[styles.statValue, { color: colors.cardTitle }]}>{formatCurrency(monthlyContributions)}</Text>
          <Text style={[styles.statLabel, { color: colors.cardSubtitle }]}>This Month</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
          <View style={styles.statIcon}>
            <Users size={24} color={colors.switchLink} />
          </View>
          <Text style={[styles.statValue, { color: colors.cardTitle }]}>{formatCurrency(totalPayouts - totalContributions)}</Text>
          <Text style={[styles.statLabel, { color: colors.cardSubtitle }]}>Net Balance</Text>
        </View>
      </ScrollView>

      {/* Filter Tabs */}
      <View style={styles.filterTabs}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
        >
          {['all', 'month', 'year'].map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.filterTab,
                { backgroundColor: selectedPeriod === period ? colors.buttonBackground : colors.cardBackground },
                { borderColor: colors.cardBorder, borderWidth: 1 }
              ]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text style={[
                styles.filterTabText,
                { color: selectedPeriod === period ? colors.buttonText : colors.cardSubtitle }
              ]}>
                {period === 'all' ? 'All Time' : 
                 period === 'month' ? 'This Month' : 'This Year'}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Transaction Type Filter */}
      <View style={styles.typeFilter}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
        >
          {[
            { key: 'all', label: 'All' },
            { key: 'contribution', label: 'Contributions' },
            { key: 'payout', label: 'Payouts' },
            { key: 'fee', label: 'Fees' }
          ].map((type) => (
            <TouchableOpacity
              key={type.key}
              style={[
                styles.typeFilterButton,
                { backgroundColor: selectedType === type.key ? colors.buttonBackground : colors.cardBackground },
                { borderColor: colors.cardBorder, borderWidth: 1 }
              ]}
              onPress={() => setSelectedType(type.key)}
            >
              <Text style={[
                styles.typeFilterText,
                { color: selectedType === type.key ? colors.buttonText : colors.cardSubtitle }
              ]}>
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Transactions List */}
      <FlatList
        data={filteredTransactions}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20, paddingHorizontal: 20 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <DollarSign size={48} color={colors.cardBorder} />
            <Text style={[styles.emptyTitle, { color: colors.cardTitle }]}>No transactions found</Text>
            <Text style={[styles.emptyDescription, { color: colors.cardSubtitle }]}>
              Transactions will appear here once you join circles and start contributing
            </Text>
          </View>
        )}
        // Added the refresh props to FlatList
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={isDark ? colors.cardTitle : colors.cardSubtitle}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom:50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  statsContainer: {
    paddingTop: 10,
    paddingBottom: 80,
  },
  statCard: {
    borderRadius: 12,
    padding: 16, 
    marginRight: 16,
    alignItems: 'center',
    justifyContent: 'center', 
    minWidth: 140,
    height: 100, 
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
  },
  statIcon: {
    marginBottom: 8, 
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
  filterTabs: {
    paddingVertical: 10,
  },
  filterScroll: {
    flexGrow: 0,
  },
  filterTab: {
    paddingHorizontal: 16, 
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    height: 35,
    borderWidth: 1,
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '500',
  },
  typeFilter: {
    paddingVertical: 10,
  },
  typeFilterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  typeFilterText: {
    fontSize: 14, 
    fontWeight: '500',
  },
  transactionCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2.22,
    elevation: 3,
    borderWidth: 1,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    marginRight: 12,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionCircle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  transactionDescription: {
    fontSize: 14,
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
  },
  transactionAmount: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  statusText: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});