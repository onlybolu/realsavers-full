import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Switch,
  StatusBar,
  useColorScheme,
  Platform,
  Modal,
  TextInput,
} from 'react-native';

import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  User,
  Settings,
  CreditCard,
  Shield,
  CircleHelp as HelpCircle,
  LogOut,
  ChevronRight,
  Bell,
  Lock,
  Smartphone,
  Globe,
  Star,
  Award,
  TrendingUp,
  CreditCard as Edit3,
  X,
} from 'lucide-react-native';
import { isIphoneX } from 'react-native-iphone-x-helper';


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

interface PaymentMethod {
  id: string;
  type: 'card' | 'bank';
  label: string;
  last4: string;
  icon: React.ReactNode;
}

const MenuSection = ({ title, children, colors }: { title: string; children: React.ReactNode; colors: ThemeColors }) => (
  <View style={styles.menuSection}>
    <Text style={[styles.menuSectionTitle, { color: colors.cardTitle }]}>{title}</Text>
    <View style={[styles.menuItemsContainer, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
      {children}
    </View>
  </View>
);

const MenuItem = ({
  icon,
  title,
  subtitle,
  onPress,
  rightComponent,
  showArrow = true,
  colors,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  onPress: () => void;
  rightComponent?: React.ReactNode;
  showArrow?: boolean;
  colors: ThemeColors;
}) => (
  <TouchableOpacity style={[styles.menuItem, { borderBottomColor: colors.cardBorder }]} onPress={onPress}>
    <View style={styles.menuItemLeft}>
      <View style={[styles.menuItemIcon, { backgroundColor: colors.inputBackground }]}>
        {icon}
      </View>
      <View style={styles.menuItemContent}>
        <Text style={[styles.menuItemTitle, { color: colors.cardTitle }]}>{title}</Text>
        {subtitle && <Text style={[styles.menuItemSubtitle, { color: colors.cardSubtitle }]}>{subtitle}</Text>}
      </View>
    </View>
    <View style={styles.menuItemRight}>
      {rightComponent}
      {showArrow && <ChevronRight size={20} color={colors.cardSubtitle} />}
    </View>
  </TouchableOpacity>
);

const PaymentMethodsModal = ({ isVisible, onClose, colors, insets, paymentMethods, setPaymentMethods }: { isVisible: boolean; onClose: () => void; colors: ThemeColors; insets: { top: number; bottom: number }; paymentMethods: PaymentMethod[]; setPaymentMethods: (methods: PaymentMethod[]) => void }) => {
  const [addCardFormVisible, setAddCardFormVisible] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolderName, setCardHolderName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const getCardTypeFromNumber = (number: string) => {
    if (number.startsWith('4')) return 'Visa';
    if (number.startsWith('5')) return 'Mastercard';
    if (number.startsWith('6')) return 'Verve';
    return 'Card';
  };

  const handleSaveCard = () => {
    if (!cardNumber || !cardHolderName || !expiry || !cvv) {
      Alert.alert('Error', 'Please fill in all card details.');
      return;
    }
    
    // Simulate API call to verify card and get details
    // In a real app, this would be an actual API call to Flutterwave's BIN endpoint
    // to get the card type and other details securely
    const cardType = getCardTypeFromNumber(cardNumber);

    const newCard: PaymentMethod = {
      id: `card_${Date.now()}`,
      type: 'card',
      label: `${cardType} ending in ${cardNumber.slice(-4)}`,
      last4: cardNumber.slice(-4),
      icon: <CreditCard size={20} color={colors.switchLink} />
    };

    setPaymentMethods([...paymentMethods, newCard]);
    Alert.alert('Success', 'New card has been added.');
    setAddCardFormVisible(false);
    setCardNumber('');
    setCardHolderName('');
    setExpiry('');
    setCvv('');
  };

  const handleRemoveCard = (id: string) => {
    Alert.alert(
      'Remove Card',
      'Are you sure you want to remove this card?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => setPaymentMethods(paymentMethods.filter(card => card.id !== id)) }
      ]
    );
  };
  
  return (
    <Modal visible={isVisible} animationType="slide" presentationStyle="pageSheet">
      <View style={[styles.modalContainer, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        <View style={[styles.modalHeader, { borderBottomColor: colors.cardBorder }]}>
          <Text style={[styles.modalTitle, { color: colors.cardTitle }]}>Payment Methods</Text>
          <TouchableOpacity onPress={onClose}>
            <X size={24} color={colors.cardSubtitle} />
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.modalContent}>
          {paymentMethods.length > 0 && !addCardFormVisible ? (
            <View>
              <Text style={[styles.sectionTitle, { color: colors.cardTitle }]}>Linked Methods</Text>
              {paymentMethods.map((method) => (
                <View key={method.id} style={[styles.paymentMethodCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
                  <View style={styles.paymentMethodInfo}>
                    <View style={[styles.paymentMethodIcon, { backgroundColor: colors.inputBackground }]}>
                      {method.icon}
                    </View>
                    <Text style={[styles.paymentMethodLabel, { color: colors.cardTitle }]}>{method.label}</Text>
                  </View>
                  <TouchableOpacity style={[styles.removeButton, { borderColor: colors.cardBorder }]} onPress={() => handleRemoveCard(method.id)}>
                    <Text style={[styles.removeButtonText, { color: colors.cardSubtitle }]}>Remove</Text>
                  </TouchableOpacity>
                </View>
              ))}
              <TouchableOpacity style={[styles.addCardButton, { backgroundColor: colors.buttonBackground }]} onPress={() => setAddCardFormVisible(true)}>
                <Text style={[styles.addCardText, { color: colors.buttonText }]}>Add New Card</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View>
              <Text style={[styles.sectionTitle, { color: colors.cardTitle }]}>Add a New Card</Text>
              <TextInput
                style={[styles.textInput, { color: colors.inputText, backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}
                placeholder="Card Number"
                placeholderTextColor={colors.inputPlaceholder}
                keyboardType="numeric"
                value={cardNumber}
                onChangeText={setCardNumber}
              />
              <TextInput
                style={[styles.textInput, { color: colors.inputText, backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}
                placeholder="Card Holder Name"
                placeholderTextColor={colors.inputPlaceholder}
                value={cardHolderName}
                onChangeText={setCardHolderName}
              />
              <View style={styles.cardDetailsRow}>
                <TextInput
                  style={[styles.textInput, { color: colors.inputText, backgroundColor: colors.inputBackground, borderColor: colors.inputBorder, flex: 1, marginRight: 10 }]}
                  placeholder="MM/YY"
                  placeholderTextColor={colors.inputPlaceholder}
                  keyboardType="numeric"
                  value={expiry}
                  onChangeText={setExpiry}
                />
                <TextInput
                  style={[styles.textInput, { color: colors.inputText, backgroundColor: colors.inputBackground, borderColor: colors.inputBorder, flex: 1 }]}
                  placeholder="CVV"
                  placeholderTextColor={colors.inputPlaceholder}
                  keyboardType="numeric"
                  secureTextEntry
                  value={cvv}
                  onChangeText={setCvv}
                />
              </View>
              <TouchableOpacity style={[styles.createButton, { backgroundColor: colors.buttonBackground }]} onPress={handleSaveCard}>
                <Text style={[styles.createButtonText, { color: colors.buttonText }]}>Save Card</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </View>
    </Modal>
  );
};


export default function ProfileWrapper() {
  return (
    <SafeAreaProvider>
      <ProfileScreen />
    </SafeAreaProvider>
  );
}

function ProfileScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const insets = useSafeAreaInsets();
  const colors = isDark ? darkColors : lightColors;

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [paymentModalVisible, setPaymentModalVisible] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);


  const userStats = {
    totalSavings: 125000,
    circlesJoined: 8,
    successfulPayouts: 15,
    reliabilityScore: 98,
  };

  const formatCurrency = (amount: number) => {
    const formattedAmount = new Intl.NumberFormat('en-US', {
      style: 'decimal',
      minimumFractionDigits: 0,
    }).format(amount);
    return `₦${formattedAmount}`;
  };

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: () => console.log('Logout') }
      ]
    );
  };
  
  const safeAreaTop = Platform.OS === 'ios' && isIphoneX() ? 44 : 20;
  const safeAreaBottom = Platform.OS === 'ios' && isIphoneX() ? 34 : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      <ScrollView style={styles.scrollView}>
        {/* Profile Header */}
        <View style={[styles.profileHeader, { backgroundColor: colors.cardBackground, paddingTop: insets.top + 20, paddingBottom: 30 }]}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' }}
              style={[styles.avatar, { borderColor: colors.cardBackground }]}
            />
            <TouchableOpacity style={[styles.editAvatarButton, { backgroundColor: colors.buttonBackground, borderColor: colors.cardBackground }]}>
              <Edit3 size={16} color={colors.buttonText} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.profileInfo}>
            <Text style={[styles.userName, { color: colors.cardTitle }]}>John Doe</Text>
            <Text style={[styles.userEmail, { color: colors.cardSubtitle }]}>john.doe@email.com</Text>
            <Text style={[styles.userPhone, { color: colors.inputPlaceholder }]}>+1 (555) 123-4567</Text>
          </View>

          <TouchableOpacity style={[styles.editProfileButton, { backgroundColor: colors.inputBackground }]} activeOpacity={0.7}>
            <Text style={[styles.editProfileText, { color: colors.switchLink }]}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View style={[styles.statsContainer, { paddingBottom: 10 }]}>
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder, borderWidth: 1 }]}>
              <View style={styles.statIcon}>
                <TrendingUp size={24} color={isDark ? colors.switchLink : '#2563eb'} />
              </View>
              <Text style={[styles.statValue, { color: colors.cardTitle }]}>{formatCurrency(userStats.totalSavings)}</Text>
              <Text style={[styles.statLabel, { color: colors.cardSubtitle }]}>Total Savings</Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder, borderWidth: 1 }]}>
              <View style={styles.statIcon}>
                <Award size={24} color={isDark ? colors.switchLink : '#059669'} />
              </View>
              <Text style={[styles.statValue, { color: colors.cardTitle }]}>{userStats.circlesJoined}</Text>
              <Text style={[styles.statLabel, { color: colors.cardSubtitle }]}>Circles Joined</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder, borderWidth: 1 }]}>
              <View style={styles.statIcon}>
                <Star size={24} color={isDark ? colors.switchLink : '#f59e0b'} />
              </View>
              <Text style={[styles.statValue, { color: colors.cardTitle }]}>{userStats.successfulPayouts}</Text>
              <Text style={[styles.statLabel, { color: colors.cardSubtitle }]}>Payouts Received</Text>
            </View>

            <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder, borderWidth: 1 }]}>
              <View style={styles.statIcon}>
                <Shield size={24} color={isDark ? colors.switchLink : '#7c3aed'} />
              </View>
              <Text style={[styles.statValue, { color: colors.cardTitle }]}>{userStats.reliabilityScore}%</Text>
              <Text style={[styles.statLabel, { color: colors.cardSubtitle }]}>Reliability Score</Text>
            </View>
          </View>
        </View>

        {/* Menu Sections */}
        <MenuSection title="Account" colors={colors}>
          <MenuItem
            icon={<CreditCard size={20} color={isDark ? colors.switchLink : '#2563eb'} />}
            title="Payment Methods"
            subtitle="Manage cards and bank accounts"
            onPress={() => setPaymentModalVisible(true)}
            colors={colors}
          />
          <MenuItem
            icon={<Shield size={20} color={isDark ? colors.switchLink : '#059669'} />}
            title="Security"
            subtitle="Password, 2FA, and privacy settings"
            onPress={() => console.log('Security')}
            colors={colors}
          />
          <MenuItem
            icon={<Bell size={20} color={isDark ? colors.switchLink : '#f59e0b'} />}
            title="Notifications"
            subtitle="Push notifications and email alerts"
            onPress={() => setNotificationsEnabled(!notificationsEnabled)}
            rightComponent={
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: colors.cardBorder, true: colors.switchLink }}
                thumbColor={notificationsEnabled ? colors.buttonText : colors.cardBorder}
              />
            }
            showArrow={false}
            colors={colors}
          />
        </MenuSection>

        <MenuSection title="Preferences" colors={colors}>
          <MenuItem
            icon={<Smartphone size={20} color={isDark ? colors.switchLink : '#7c3aed'} />}
            title="Biometric Login"
            subtitle="Use fingerprint or face ID"
            onPress={() => setBiometricEnabled(!biometricEnabled)}
            rightComponent={
              <Switch
                value={biometricEnabled}
                onValueChange={setBiometricEnabled}
                trackColor={{ false: colors.cardBorder, true: colors.switchLink }}
                thumbColor={biometricEnabled ? colors.buttonText : colors.cardBorder}
              />
            }
            showArrow={false}
            colors={colors}
          />
          <MenuItem
            icon={<Globe size={20} color={colors.cardSubtitle} />}
            title="Language"
            subtitle="English (US)"
            onPress={() => console.log('Language')}
            colors={colors}
          />
          <MenuItem
            icon={<Settings size={20} color={colors.cardSubtitle} />}
            title="App Settings"
            subtitle="Theme, currency, and more"
            onPress={() => console.log('App Settings')}
            colors={colors}
          />
        </MenuSection>

        <MenuSection title="Support" colors={colors}>
          <MenuItem
            icon={<HelpCircle size={20} color={isDark ? colors.switchLink : '#2563eb'} />}
            title="Help Center"
            subtitle="FAQs and support articles"
            onPress={() => console.log('Help Center')}
            colors={colors}
          />
          <MenuItem
            icon={<User size={20} color={isDark ? colors.switchLink : '#059669'} />}
            title="Contact Support"
            subtitle="Get help from our team"
            onPress={() => console.log('Contact Support')}
            colors={colors}
          />
        </MenuSection>

        <MenuSection title="Legal" colors={colors}>
          <MenuItem
            icon={<Lock size={20} color={colors.cardSubtitle} />}
            title="Privacy Policy"
            subtitle="How we protect your data"
            onPress={() => console.log('Privacy Policy')}
            colors={colors}
          />
          <MenuItem
            icon={<Shield size={20} color={colors.cardSubtitle} />}
            title="Terms of Service"
            subtitle="App usage terms and conditions"
            onPress={() => console.log('Terms of Service')}
            colors={colors}
          />
        </MenuSection>

        {/* Logout Button */}
        <TouchableOpacity style={[styles.logoutButton, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]} onPress={handleLogout} activeOpacity={0.7}>
          <LogOut size={20} color="#ef4444" />
          <Text style={[styles.logoutText, { color: '#ef4444' }]}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
      <PaymentMethodsModal
        isVisible={paymentModalVisible}
        onClose={() => setPaymentModalVisible(false)}
        colors={colors}
        insets={insets}
        paymentMethods={paymentMethods}
        setPaymentMethods={setPaymentMethods}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingBottom: 20,
  },
  profileHeader: {
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e5e7eb',
    borderWidth: 2,
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 20,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    marginBottom: 2,
  },
  userPhone: {
    fontSize: 14,
  },
  editProfileButton: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  editProfileText: {
    fontSize: 14,
    fontWeight: '500',
  },
  statsContainer: {
    paddingHorizontal: 14,
    paddingBottom: 10,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statCard: {
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 6,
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
    marginBottom: 12,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
  menuSection: {
    marginBottom: 20,
  },
  menuSectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  menuItemsContainer: {
    borderRadius: 12,
    marginHorizontal: 20,
    borderWidth: 1,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemIcon: {
    marginRight: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  menuItemSubtitle: {
    fontSize: 14,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 20,
    borderWidth: 1,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  // New modal styles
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
  paymentMethodCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  paymentMethodInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paymentMethodIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  paymentMethodLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  removeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  removeButtonText: {
    fontSize: 12,
    fontWeight: '500',
  },
  addCardButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  addCardText: {
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  cardDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  createButton: {
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  flutterwaveButton: {
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  flutterwaveButtonText: {
    fontSize: 16,
    fontWeight: '600',
  }
});