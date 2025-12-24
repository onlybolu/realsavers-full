import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  StatusBar,
  useColorScheme,
  Platform,
} from 'react-native';
import {
  Plus,
  Users,
  Calendar,
  DollarSign,
  Search,
  Filter,
  X,
  Clock,
  TrendingUp,
  CircleAlert as AlertCircle,
} from 'lucide-react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { isIphoneX } from 'react-native-iphone-x-helper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { PayWithFlutterwave } from 'flutterwave-react-native';
import React from 'react';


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

type ThemeColors = typeof darkColors;

interface Circle {
  id: string;
  name: string;
  description: string;
  totalMembers: number;
  monthlyContribution: number;
  nextPayout: string;
  status: 'active' | 'pending' | 'completed';
  currentRound: number;
  totalRounds: number;
  totalAmount: number;
  yourTurn: number;
  isCreator: boolean;
  payoutOrder: string[];
}

interface Member {
  id: string;
  name: string;
  isCreator?: boolean;
}

interface CreateModalProps {
  isVisible: boolean;
  onClose: () => void;
  colors: ThemeColors;
  insets: { top: number; bottom: number };
  newCircleName: string;
  setNewCircleName: (text: string) => void;
  newCircleDescription: string;
  setNewCircleDescription: (text: string) => void;
  newCircleContribution: string;
  setNewCircleContribution: (text: string) => void;
  newCircleMembers: string;
  setNewCircleMembers: (text: string) => void;
  newCircleStartDate: Date | null;
  setNewCircleStartDate: (date: Date | null) => void;
  handleCreateCircleSubmit: () => void;
}

interface DetailsModalProps {
  isVisible: boolean;
  onClose: () => void;
  colors: ThemeColors;
  insets: { top: number; bottom: number };
  selectedCircle: Circle | null;
  members: Member[];
  handleBeginSavings: (circleId: string) => void;
}

interface PaymentInitiationModalProps {
  isVisible: boolean;
  onClose: () => void;
  colors: ThemeColors;
  insets: { top: number; bottom: number };
  onPaymentSuccess: (circleData: any) => void;
  circleData: { name: string; amount: number; };
}

const CreateCircleModal = ({
  isVisible,
  onClose,
  colors,
  insets,
  newCircleName,
  setNewCircleName,
  newCircleDescription,
  setNewCircleDescription,
  newCircleContribution,
  setNewCircleContribution,
  newCircleMembers,
  setNewCircleMembers,
  newCircleStartDate,
  setNewCircleStartDate,
  handleCreateCircleSubmit,
}: CreateModalProps) => {
  const [showDatePicker, setShowDatePicker] = useState(false);

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setNewCircleStartDate(selectedDate);
    }
  };

  const formattedDate = newCircleStartDate ? newCircleStartDate.toLocaleDateString() : 'Select start date';

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={[styles.modalContainer, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        <View style={[styles.modalHeader, { borderBottomColor: colors.cardBorder }]}>
          <Text style={[styles.modalTitle, { color: colors.cardTitle }]}>Create New Circle</Text>
          <TouchableOpacity onPress={onClose}>
            <X size={24} color={colors.cardSubtitle} />
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.modalContent}>
          <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, { color: colors.cardSubtitle }]}>Circle Name</Text>
            <TextInput
              style={[styles.textInput, { color: colors.inputText, backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}
              placeholder="Enter circle name"
              placeholderTextColor={colors.inputPlaceholder}
              value={newCircleName}
              onChangeText={setNewCircleName}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, { color: colors.cardSubtitle }]}>Description</Text>
            <TextInput
              style={[styles.textInput, styles.textArea, { color: colors.inputText, backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}
              placeholder="Describe the purpose of this circle"
              placeholderTextColor={colors.inputPlaceholder}
              multiline
              numberOfLines={3}
              value={newCircleDescription}
              onChangeText={setNewCircleDescription}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, { color: colors.cardSubtitle }]}>Monthly Contribution</Text>
            <TextInput
              style={[styles.textInput, { color: colors.inputText, backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}
              placeholder="₦0"
              placeholderTextColor={colors.inputPlaceholder}
              keyboardType="numeric"
              value={newCircleContribution}
              onChangeText={setNewCircleContribution}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, { color: colors.cardSubtitle }]}>Number of Members</Text>
            <TextInput
              style={[styles.textInput, { color: colors.inputText, backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}
              placeholder="5"
              placeholderTextColor={colors.inputPlaceholder}
              keyboardType="numeric"
              value={newCircleMembers}
              onChangeText={setNewCircleMembers}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={[styles.inputLabel, { color: colors.cardSubtitle }]}>Start Date</Text>
            <TouchableOpacity style={[styles.dateInput, { borderColor: colors.inputBorder }]} onPress={() => setShowDatePicker(true)}>
              <Calendar size={20} color={colors.inputPlaceholder} />
              <Text style={[styles.dateText, { color: newCircleStartDate ? colors.inputText : colors.inputPlaceholder }]}>
                {formattedDate}
              </Text>
            </TouchableOpacity>
            {showDatePicker && (
              <DateTimePicker
                value={newCircleStartDate || new Date()}
                mode="date"
                display="default"
                onChange={onDateChange}
                minimumDate={new Date()}
              />
            )}
          </View>
          <TouchableOpacity
            style={[styles.createButton, { backgroundColor: colors.buttonBackground }]}
            activeOpacity={0.7}
            onPress={handleCreateCircleSubmit}
          >
            <Text style={[styles.createButtonText, { color: colors.buttonText }]}>Create Circle</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </Modal>
  );
};

const CircleDetailsModal = ({
  isVisible,
  onClose,
  colors,
  insets,
  selectedCircle,
  members,
  handleBeginSavings,
}: DetailsModalProps) => {
  if (!selectedCircle) return null;
  const isDark = colors.background === darkColors.background;
  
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    const formattedAmount = new Intl.NumberFormat('en-US', {
      style: 'decimal',
      minimumFractionDigits: 0,
    }).format(amount);
    return `₦${formattedAmount}`;
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={[styles.modalContainer, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        <View style={[styles.modalHeader, { borderBottomColor: colors.cardBorder }]}>
          <Text style={[styles.modalTitle, { color: colors.cardTitle }]}>{selectedCircle.name}</Text>
          <TouchableOpacity onPress={onClose}>
            <X size={24} color={colors.cardSubtitle} />
          </TouchableOpacity>
        </View>
        <ScrollView style={[styles.modalContent, { paddingHorizontal: 20 }]}>
          <View style={[styles.overviewCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
            <Text style={[styles.overviewTitle, { color: colors.cardTitle }]}>Overview</Text>
            <Text style={[styles.overviewDescription, { color: colors.cardSubtitle }]}>{selectedCircle.description}</Text>
            <View style={[styles.divider, { backgroundColor: colors.cardBorder }]} />
            <View style={styles.overviewRow}>
              <View style={styles.overviewItem}>
                <Text style={[styles.overviewLabel, { color: colors.cardSubtitle }]}>Monthly</Text>
                <Text style={[styles.overviewValue, { color: colors.cardTitle }]}>
                  {formatCurrency(selectedCircle.monthlyContribution)}
                </Text>
              </View>
              <View style={styles.overviewItem}>
                <Text style={[styles.overviewLabel, { color: colors.cardSubtitle }]}>Total Value</Text>
                <Text style={[styles.overviewValue, { color: colors.cardTitle }]}>
                  {formatCurrency(selectedCircle.totalAmount)}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.sectionMargin}>
            <Text style={[styles.sectionTitle, { color: colors.cardTitle }]}>Members</Text>
            {members.slice(0, selectedCircle.totalMembers).map((member, index) => (
              <View key={member.id} style={[styles.memberCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
                <View style={styles.memberInfo}>
                  <Users size={20} color={colors.switchLink} />
                  <Text style={[styles.memberName, { color: colors.cardTitle }]}>{member.name}</Text>
                </View>
                {member.isCreator && (
                  <View style={[styles.creatorBadge, { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#fef3c7' }]}>
                    <Text style={[styles.creatorText, { color: isDark ? colors.headerTitle : '#92400e' }]}>Creator</Text>
                  </View>
                )}
                {selectedCircle.yourTurn === index + 1 && selectedCircle.status === 'active' && (
                  <View style={[styles.yourTurnBadge, { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#fef3c7' }]}>
                    <Text style={[styles.yourTurnText, { color: isDark ? colors.switchLink : '#92400e' }]}>Your Turn</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
          <View style={styles.sectionMargin}>
            <Text style={[styles.sectionTitle, { color: colors.cardTitle }]}>Payout History</Text>
            {selectedCircle.payoutOrder.map((memberId, index) => {
              const member = members.find(m => m.id === memberId);
              const isPayoutCompleted = index < selectedCircle.currentRound;
              return (
                <View key={index} style={[styles.historyCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
                  <Text style={[styles.historyRound, { color: colors.cardSubtitle }]}>Round {index + 1}</Text>
                  <Text style={[styles.historyMember, { color: colors.cardTitle }]}>
                    Payout to {member?.name}
                  </Text>
                  <Text style={[styles.historyStatus, { color: isPayoutCompleted ? getStatusColor('completed') : colors.switchLink }]}>
                    {isPayoutCompleted ? 'Completed' : 'Pending'}
                  </Text>
                </View>
              );
            })}
          </View>
          {selectedCircle.isCreator && selectedCircle.status === 'pending' && (
            <TouchableOpacity
              style={[styles.beginSavingsButton, { backgroundColor: colors.buttonBackground }]}
              onPress={() => handleBeginSavings(selectedCircle.id)}
              activeOpacity={0.7}
            >
              <Text style={[styles.beginSavingsText, { color: colors.buttonText }]}>
                Begin Savings
              </Text>
            </TouchableOpacity>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
};


export default function CirclesScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const insets = useSafeAreaInsets();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [detailsModalVisible, setDetailsModalVisible] = useState(false);
  const [selectedCircle, setSelectedCircle] = useState<Circle | null>(null);
  
  // New state to manage the temporary circle data before payment
  const [pendingCircleData, setPendingCircleData] = useState<any | null>(null);
  const [userPaymentMethods, setUserPaymentMethods] = useState([
    { id: '1', label: 'Visa ending in 4242' }
  ]);

  const [circles, setCircles] = useState<Circle[]>([
    {
      id: '1',
      name: 'Family Circle',
      description: 'Monthly family savings for emergency fund',
      totalMembers: 10,
      monthlyContribution: 2000,
      nextPayout: '2024-02-15',
      status: 'active',
      currentRound: 3,
      totalRounds: 10,
      totalAmount: 20000,
      yourTurn: 7,
      isCreator: true,
      payoutOrder: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
    },
    {
      id: '2',
      name: 'Office Savings',
      description: 'Workplace savings group for professional development',
      totalMembers: 8,
      monthlyContribution: 2500,
      nextPayout: '2024-02-20',
      status: 'active',
      currentRound: 5,
      totalRounds: 8,
      totalAmount: 20000,
      yourTurn: 2,
      isCreator: false,
      payoutOrder: ['1', '2', '3', '4', '5', '6', '7', '8'],
    },
    {
      id: '3',
      name: 'Friends Fund',
      description: 'Casual savings with college friends',
      totalMembers: 6,
      monthlyContribution: 500,
      nextPayout: '2024-02-28',
      status: 'pending',
      currentRound: 1,
      totalRounds: 6,
      totalAmount: 3000,
      yourTurn: 4,
      isCreator: false,
      payoutOrder: ['1', '2', '3', '4', '5', '6'],
    },
    {
      id: '4',
      name: 'Investment Club',
      description: 'High-value investment savings circle',
      totalMembers: 5,
      monthlyContribution: 5000,
      nextPayout: '2024-03-10',
      status: 'completed',
      currentRound: 5,
      totalRounds: 5,
      totalAmount: 25000,
      yourTurn: 3,
      isCreator: true,
      payoutOrder: ['1', '2', '3', '4', '5'],
    },
  ]);

  const [members, setMembers] = useState<Member[]>([
    { id: '1', name: 'You (Creator)', isCreator: true },
    { id: '2', name: 'John Doe' },
    { id: '3', name: 'Jane Smith' },
    { id: '4', name: 'Peter Jones' },
    { id: '5', name: 'Lisa Brown' },
    { id: '6', name: 'Michael White' },
    { id: '7', name: 'Sarah Davis' },
    { id: '8', name: 'David Wilson' },
    { id: '9', name: 'Laura Martinez' },
    { id: '10', name: 'Chris Miller' },
  ]);
  

  const colors = isDark ? darkColors : lightColors;
  const safeAreaTop = Platform.OS === 'ios' && isIphoneX() ? 44 : 20;
  const safeAreaBottom = Platform.OS === 'ios' && isIphoneX() ? 34 : 0;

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

  const filteredCircles = circles.filter((circle) => {
    const matchesSearch =
      circle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      circle.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || circle.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const handleCreateCircle = () => {
    setCreateModalVisible(true);
  };

  const handleViewDetails = (circle: Circle) => {
    setSelectedCircle(circle);
    setDetailsModalVisible(true);
  };

  const handleBeginSavings = (circleId: string) => {
    Alert.alert(
      'Begin Savings',
      'This action will start the monthly payout algorithm. Are you sure?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Begin',
          onPress: () => {
            const updatedCircles = circles.map((circle) => {
              if (circle.id === circleId) {
                const memberIds = members.slice(0, circle.totalMembers).map(m => m.id);
                for (let i = memberIds.length - 1; i > 0; i--) {
                  const j = Math.floor(Math.random() * (i + 1));
                  [memberIds[i], memberIds[j]] = [memberIds[j], memberIds[i]];
                }
            
                const creatorId = '1';
                const yourTurnIndex = memberIds.findIndex(id => id === creatorId);
                const yourTurn = yourTurnIndex !== -1 ? yourTurnIndex + 1 : 1;
            
                return {
                  ...circle,
                  status: 'active' as const, 
                  yourTurn: yourTurn,
                  payoutOrder: memberIds,
                  currentRound: 1,
                };
              }
              return circle;
            });
            setCircles(updatedCircles);
            
            const updatedSelectedCircle = updatedCircles.find(c => c.id === circleId);
            if (updatedSelectedCircle) {
              setSelectedCircle(updatedSelectedCircle); 
            }

            Alert.alert('Success', 'Savings algorithm started and payout order is now active!');
          },
          style: 'destructive',
        },
      ]
    );
  };

  const [newCircleName, setNewCircleName] = useState('');
  const [newCircleDescription, setNewCircleDescription] = useState('');
  const [newCircleContribution, setNewCircleContribution] = useState('');
  const [newCircleMembers, setNewCircleMembers] = useState('');
  const [newCircleStartDate, setNewCircleStartDate] = useState<Date | null>(null);

  const handleCreateCircleSubmit = () => {
    if (!newCircleName || !newCircleDescription || !newCircleContribution || !newCircleMembers || !newCircleStartDate) {
      Alert.alert('Error', 'Please fill in all fields to create a circle.');
      return;
    }

    const newId = (circles.length + 1).toString();
    const totalMembers = parseInt(newCircleMembers, 10);
    const monthlyContribution = parseInt(newCircleContribution, 10);
    
    const newCircleData = {
      id: newId,
      name: newCircleName,
      description: newCircleDescription,
      totalMembers: totalMembers,
      monthlyContribution: monthlyContribution,
      nextPayout: newCircleStartDate.toISOString().split('T')[0],
      status: 'pending',
      currentRound: 0,
      totalRounds: totalMembers,
      totalAmount: monthlyContribution * totalMembers,
      yourTurn: 0, // Will be set after payment and shuffle
      isCreator: true,
      payoutOrder: [], // Will be set after payment and shuffle
    };
    
    // Check if the user has a saved card
    if (userPaymentMethods.length > 0) {
      // Simulate automatic debit from a saved card
      Alert.alert(
        'Payment Confirmation',
        `Deduct ₦${monthlyContribution} from your saved card?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Pay',
            onPress: () => {
              // In a real app, this would be an API call to charge a tokenized card
              Alert.alert('Success', `Payment of ₦${monthlyContribution} has been deducted.`);
              // Create the circle after successful payment
              const memberIds = members.slice(0, totalMembers).map(m => m.id);
              for (let i = memberIds.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [memberIds[i], memberIds[j]] = [memberIds[j], memberIds[i]];
              }
              const creatorId = '1';
              const yourTurnIndex = memberIds.findIndex(id => id === creatorId);
              const yourTurn = yourTurnIndex !== -1 ? yourTurnIndex + 1 : 1;

              const finalCircle = {
                ...newCircleData,
                status: 'pending' as const, // The creator has paid, but the circle is pending other members
                yourTurn,
                payoutOrder: memberIds,
              };

              setCircles([...circles, finalCircle]);
              Alert.alert('Success', `Circle "${newCircleName}" created successfully!`);
              setCreateModalVisible(false);
              setNewCircleName('');
              setNewCircleDescription('');
              setNewCircleContribution('');
              setNewCircleMembers('');
              setNewCircleStartDate(null);
            },
            style: 'destructive',
          },
        ]
      );
    } else {
      // If no saved card, show the payment modal
      setPendingCircleData(newCircleData);
      setCreateModalVisible(false); // Close the create modal
    }
  };

  const handlePaymentSuccess = (circleData: any) => {
    // This function is called from the payment modal after a successful payment
    const memberIds = members.slice(0, circleData.totalMembers).map(m => m.id);
    for (let i = memberIds.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [memberIds[i], memberIds[j]] = [memberIds[j], memberIds[i]];
    }
    const creatorId = '1';
    const yourTurnIndex = memberIds.findIndex(id => id === creatorId);
    const yourTurn = yourTurnIndex !== -1 ? yourTurnIndex + 1 : 1;
    
    const finalCircle = {
      ...circleData,
      status: 'pending' as const,
      yourTurn,
      payoutOrder: memberIds,
    };
    
    setCircles([...circles, finalCircle]);
    Alert.alert('Success', `Circle "${circleData.name}" created successfully!`);
    setPendingCircleData(null);
    setCreateModalVisible(false);
    setNewCircleName('');
    setNewCircleDescription('');
    setNewCircleContribution('');
    setNewCircleMembers('');
    setNewCircleStartDate(null);
  };
  

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingBottom: 0 }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <View style={[styles.header, { paddingTop: insets.top + 10, paddingBottom: 10 }]}>
        <Text style={[styles.title, { color: colors.cardTitle }]}>My Circles</Text>
        <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.buttonBackground }]} onPress={handleCreateCircle}>
          <Plus size={20} color={colors.buttonText} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchSection}>
        <View style={[styles.searchBar, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
          <Search size={20} color={colors.cardSubtitle} />
          <TextInput
            style={[styles.searchInput, { color: colors.inputText, marginLeft: 12 }]}
            placeholder="Search circles..."
            placeholderTextColor={colors.inputPlaceholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity
          style={[styles.filterButton, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}
          onPress={() => setFilterModalVisible(true)}
        >
          <Filter size={20} color={colors.switchLink} />
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterPills}
        contentContainerStyle={{ paddingHorizontal: 20 }}
      >
        {['all', 'active', 'pending', 'completed'].map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterPill,
              { backgroundColor: selectedFilter === filter ? colors.buttonBackground : colors.cardBackground },
              { borderColor: colors.cardBorder, borderWidth: 1 }
            ]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text style={[
              styles.filterPillText,
              { color: selectedFilter === filter ? colors.buttonText : colors.cardSubtitle }
            ]}>
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        style={styles.circlesList}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: safeAreaBottom + 20 }}
      >
        {filteredCircles.map((circle) => (
          <View key={circle.id} style={[styles.circleCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
            <View style={styles.circleHeader}>
              <View style={styles.circleInfo}>
                <View style={styles.circleTitleRow}>
                  <Text style={[styles.circleName, { color: colors.cardTitle }]}>{circle.name}</Text>
                  {circle.isCreator && (
                    <View style={[styles.creatorBadge, { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#fef3c7' }]}>
                      <Text style={[styles.creatorText, { color: isDark ? colors.headerTitle : '#92400e' }]}>Creator</Text>
                    </View>
                  )}
                </View>
                <Text style={[styles.circleDescription, { color: colors.cardSubtitle }]}>{circle.description}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(circle.status) }]}>
                <Text style={[styles.statusText, { color: colors.buttonText }]}>{circle.status}</Text>
              </View>
            </View>
            <View style={styles.circleMetrics}>
              <View style={styles.metric}>
                <View style={styles.metricIcon}>
                  <Users size={16} color={colors.switchLink} />
                </View>
                <View>
                  <Text style={[styles.metricValue, { color: colors.cardTitle }]}>{circle.totalMembers}</Text>
                  <Text style={[styles.metricLabel, { color: colors.cardSubtitle }]}>Members</Text>
                </View>
              </View>
              <View style={styles.metric}>
                <View style={styles.metricIcon}>
                  <DollarSign size={16} color={colors.switchLink} />
                </View>
                <View>
                  <Text style={[styles.metricValue, { color: colors.cardTitle }]}>
                    {formatCurrency(circle.monthlyContribution)}
                  </Text>
                  <Text style={[styles.metricLabel, { color: colors.cardSubtitle }]}>Monthly</Text>
                </View>
              </View>
              <View style={styles.metric}>
                <View style={styles.metricIcon}>
                  <TrendingUp size={16} color={colors.switchLink} />
                </View>
                <View>
                  <Text style={[styles.metricValue, { color: colors.cardTitle }]}>
                    {formatCurrency(circle.totalAmount)}
                  </Text>
                  <Text style={[styles.metricLabel, { color: colors.cardSubtitle }]}>Total</Text>
                </View>
              </View>
            </View>
            <View style={styles.circleProgress}>
              <Text style={[styles.progressLabel, { color: colors.cardSubtitle }]}>
                Round {circle.currentRound} of {circle.totalRounds}
              </Text>
              <View style={[styles.progressBar, { backgroundColor: colors.inputBackground }]}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${(circle.currentRound / circle.totalRounds) * 100}%`,
                      backgroundColor: colors.switchLink,
                    }
                  ]}
                />
              </View>
            </View>
            <View style={styles.circleFooter}>
              <View style={styles.nextInfo}>
                <Clock size={16} color={colors.cardSubtitle} />
                <Text style={[styles.nextInfoText, { color: colors.cardSubtitle }]}>
                  {circle.status === 'active'
                    ? `Next: ${formatDate(circle.nextPayout)}`
                    : circle.status === 'pending'
                    ? 'Waiting to start'
                    : 'Completed'
                  }
                </Text>
              </View>
              {circle.yourTurn === circle.currentRound + 1 && circle.status === 'active' && (
                <View style={[styles.yourTurnBadge, { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#fef3c7' }]}>
                  <AlertCircle size={14} color={isDark ? colors.switchLink : '#f59e0b'} />
                  <Text style={[styles.yourTurnText, { color: isDark ? colors.switchLink : '#92400e' }]}>Your turn next!</Text>
                </View>
              )}
            </View>
            <TouchableOpacity style={[styles.viewButton, { backgroundColor: colors.inputBackground }]} activeOpacity={0.7} onPress={() => handleViewDetails(circle)}>
              <Text style={[styles.viewButtonText, { color: colors.switchLink }]}>View Details</Text>
            </TouchableOpacity>
          </View>
        ))}
        {filteredCircles.length === 0 && (
          <View style={styles.emptyState}>
            <Users size={48} color={colors.cardBorder} />
            <Text style={[styles.emptyTitle, { color: colors.cardTitle }]}>No circles found</Text>
            <Text style={[styles.emptyDescription, { color: colors.cardSubtitle }]}>
              {searchQuery || selectedFilter !== 'all'
                ? 'Try adjusting your search or filter'
                : 'Create your first savings circle to get started'
              }
            </Text>
            {!searchQuery && selectedFilter === 'all' && (
              <TouchableOpacity style={[styles.emptyButton, { backgroundColor: colors.buttonBackground }]} activeOpacity={0.7} onPress={handleCreateCircle}>
                <Text style={[styles.emptyButtonText, { color: colors.buttonText }]}>Create Circle</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </ScrollView>

      <CreateCircleModal
        isVisible={createModalVisible}
        onClose={() => setCreateModalVisible(false)}
        colors={colors}
        insets={insets}
        newCircleName={newCircleName}
        setNewCircleName={setNewCircleName}
        newCircleDescription={newCircleDescription}
        setNewCircleDescription={setNewCircleDescription}
        newCircleContribution={newCircleContribution}
        setNewCircleContribution={setNewCircleContribution}
        newCircleMembers={newCircleMembers}
        setNewCircleMembers={setNewCircleMembers}
        newCircleStartDate={newCircleStartDate}
        setNewCircleStartDate={setNewCircleStartDate}
        handleCreateCircleSubmit={handleCreateCircleSubmit}
      />
      <CircleDetailsModal
        isVisible={detailsModalVisible}
        onClose={() => setDetailsModalVisible(false)}
        colors={colors}
        insets={insets}
        selectedCircle={selectedCircle}
        members={members}
        handleBeginSavings={handleBeginSavings}
      />
      {/* {pendingCircleData && (
        <PaymentInitiationModal
          isVisible={true}
          onClose={() => setPendingCircleData(null)}
          colors={colors}
          insets={insets}
          onPaymentSuccess={handlePaymentSuccess}
          circleData={{ name: pendingCircleData.name, amount: pendingCircleData.monthlyContribution }}
        />
      )} */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 40,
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
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 12,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  filterPills: {
    marginBottom: 20,
    paddingBottom: 30,
  },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    height: 35,
  },
  filterPillText: {
    fontSize: 14,
    fontWeight: '500',
  },
  circlesList: {
    // flex: 1,
  },
  circleCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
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
  circleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  circleInfo: {
    flex: 1,
    marginRight: 12,
  },
  circleTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  circleName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  creatorBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 8,
  },
  creatorText: {
    fontSize: 10,
    fontWeight: '600',
  },
  circleDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  circleMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  metric: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metricIcon: {
    marginRight: 8,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  metricLabel: {
    fontSize: 12,
  },
  circleProgress: {
    marginBottom: 16,
  },
  progressLabel: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '500',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  circleFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  nextInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nextInfoText: {
    fontSize: 14,
    marginLeft: 6,
  },
  yourTurnBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  yourTurnText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  viewButton: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  viewButtonText: {
    fontSize: 14,
    fontWeight: '600',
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
    marginBottom: 24,
  },
  emptyButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyButtonText: {
    fontWeight: '600',
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalContent: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  dateText: {
    fontSize: 16,
    marginLeft: 12,
  },
  createButton: {
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  overviewCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
  },
  overviewTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  overviewDescription: {
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
  },
  divider: {
    height: 1,
    marginBottom: 16,
  },
  overviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  overviewItem: {
    flex: 1,
  },
  overviewLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4,
  },
  overviewValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  sectionMargin: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  memberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  memberInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  memberName: {
    fontSize: 16,
    marginLeft: 12,
    fontWeight: '500',
  },
  historyCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyRound: {
    fontSize: 14,
  },
  historyMember: {
    fontSize: 14,
    fontWeight: '600',
  },
  historyStatus: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  beginSavingsButton: {
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
    marginHorizontal: 20,
  },
  beginSavingsText: {
    fontSize: 16,
    fontWeight: '600',
  },
  paymentButton: {
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  paymentButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});