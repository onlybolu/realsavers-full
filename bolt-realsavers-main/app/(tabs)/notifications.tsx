import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
  useColorScheme,
  Platform,
  Modal,
} from 'react-native';
import {
  Bell,
  Clock,
  CircleAlert as AlertCircle,
  DollarSign,
  Users,
  Calendar,
  Settings,
  Check,
  X,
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

type ThemeColors = typeof darkColors;

interface Notification {
  id: string;
  type: 'contribution_due' | 'payout_received' | 'round_started' | 'member_joined' | 'payment_failed';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  circle?: string;
  actionRequired?: boolean;
}

interface NotificationDetailModalProps {
  isVisible: boolean;
  onClose: () => void;
  notification: Notification | null;
  markAsRead: (id: string) => void;
  colors: ThemeColors;
  insets: { top: number; bottom: number };
}

const NotificationDetailModal = ({ isVisible, onClose, notification, markAsRead, colors, insets }: NotificationDetailModalProps) => {
  if (!notification) return null;

  const handleMarkAsRead = () => {
    markAsRead(notification.id);
    onClose();
  };
  
  const getNotificationIcon = (type: string) => {
    const isDark = colors.background === darkColors.background;
    switch (type) {
      case 'contribution_due':
        return <Clock size={24} color={isDark ? colors.switchLink : '#f59e0b'} />;
      case 'payout_received':
        return <DollarSign size={24} color={isDark ? colors.switchLink : '#10b981'} />;
      case 'round_started':
        return <Calendar size={24} color={isDark ? colors.switchLink : '#2563eb'} />;
      case 'member_joined':
        return <Users size={24} color={isDark ? colors.switchLink : '#7c3aed'} />;
      case 'payment_failed':
        return <AlertCircle size={24} color={isDark ? colors.switchLink : '#ef4444'} />;
      default:
        return <Bell size={24} color={colors.cardSubtitle} />;
    }
  };

  return (
    <Modal visible={isVisible} animationType="slide" presentationStyle="pageSheet">
      <View style={[styles.modalContainer, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        <View style={[styles.modalHeader, { borderBottomColor: colors.cardBorder }]}>
          <Text style={[styles.modalTitle, { color: colors.cardTitle }]}>{notification.title}</Text>
          <TouchableOpacity onPress={onClose}>
            <X size={24} color={colors.cardSubtitle} />
          </TouchableOpacity>
        </View>
        <ScrollView contentContainerStyle={[styles.modalContent, { paddingHorizontal: 20, paddingBottom: insets.bottom }]}>
          <View style={[styles.notificationDetailCard, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}>
            <View style={styles.notificationHeader}>
              <View style={styles.iconContainer}>
                {getNotificationIcon(notification.type)}
              </View>
              <View style={styles.notificationInfo}>
                <Text style={[styles.detailTitle, { color: colors.cardTitle }]}>{notification.title}</Text>
                <View style={styles.notificationMeta}>
                  <Text style={[styles.timestamp, { color: colors.cardSubtitle }]}>{notification.timestamp}</Text>
                  {notification.circle && (
                    <>
                      <Text style={[styles.metaSeparator, { color: colors.cardSubtitle }]}>•</Text>
                      <Text style={[styles.circle, { color: colors.switchLink }]}>{notification.circle}</Text>
                    </>
                  )}
                </View>
              </View>
            </View>
            <Text style={[styles.detailMessage, { color: colors.cardSubtitle }]}>
              {notification.message}
            </Text>
            {notification.actionRequired && (
              <View style={[styles.actionSection, { borderTopColor: colors.cardBorder, marginTop: 20 }]}>
                <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.inputBackground }]} activeOpacity={0.7}>
                  <Text style={[styles.actionButtonText, { color: colors.switchLink }]}>Take Action</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
          <TouchableOpacity style={[styles.modalMarkReadButton, { backgroundColor: colors.buttonBackground }]} onPress={handleMarkAsRead}>
            <Text style={[styles.modalMarkReadText, { color: colors.buttonText }]}>Mark as Read</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </Modal>
  );
};

export default function NotificationsWrapper() {
  return (
    <SafeAreaProvider>
      <NotificationsScreen />
    </SafeAreaProvider>
  );
}

function NotificationsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const insets = useSafeAreaInsets();
  const colors = isDark ? darkColors : lightColors;

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'contribution_due',
      title: 'Contribution Due Soon',
      message: 'Your monthly contribution for Family Circle (₦2,000) is due in 3 days',
      timestamp: '2024-01-20T10:30:00Z',
      isRead: false,
      circle: 'Family Circle',
      actionRequired: true,
    },
    {
      id: '2',
      type: 'payout_received',
      title: 'Payout Received!',
      message: 'You have received ₦20,000 from Office Savings circle',
      timestamp: '2024-01-19T14:15:00Z',
      isRead: false,
      circle: 'Office Savings',
      actionRequired: false,
    },
    {
      id: '3',
      type: 'member_joined',
      title: 'New Member Joined',
      message: 'Sarah Johnson joined your Friends Fund circle',
      timestamp: '2024-01-18T09:45:00Z',
      isRead: true,
      circle: 'Friends Fund',
      actionRequired: false,
    },
    {
      id: '4',
      type: 'round_started',
      title: 'New Round Started',
      message: 'Round 4 of Investment Club has begun. Next payout: March 15th',
      timestamp: '2024-01-17T12:00:00Z',
      isRead: true,
      circle: 'Investment Club',
      actionRequired: false,
    },
    {
      id: '5',
      type: 'payment_failed',
      title: 'Payment Failed',
      message: 'Your contribution to Office Savings could not be processed. Please update your payment method',
      timestamp: '2024-01-16T16:20:00Z',
      isRead: true,
      circle: 'Office Savings',
      actionRequired: true,
    },
  ]);

  const [notificationSettings, setNotificationSettings] = useState({
    contributionReminders: true,
    payoutAlerts: true,
    roundUpdates: true,
    memberActivity: false,
    marketingEmails: false,
  });

  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      });
    }
  };

  const getNotificationIcon = (type: string) => {
    const iconColor = colors.switchLink;
    switch (type) {
      case 'contribution_due':
        return <Clock size={24} color={isDark ? colors.switchLink : '#f59e0b'} />;
      case 'payout_received':
        return <DollarSign size={24} color={isDark ? colors.switchLink : '#10b981'} />;
      case 'round_started':
        return <Calendar size={24} color={isDark ? colors.switchLink : '#2563eb'} />;
      case 'member_joined':
        return <Users size={24} color={isDark ? colors.switchLink : '#7c3aed'} />;
      case 'payment_failed':
        return <AlertCircle size={24} color={isDark ? colors.switchLink : '#ef4444'} />;
      default:
        return <Bell size={24} color={colors.cardSubtitle} />;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };
  
  const handleNotificationPress = (notification: Notification) => {
    setSelectedNotification(notification);
    setDetailModalVisible(true);
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <View style={[styles.header, { paddingTop: insets.top + 10, paddingBottom: 10 }]}>
        <View style={styles.titleContainer}>
          <Text style={[styles.title, { color: colors.cardTitle }]}>Alerts</Text>
          {unreadCount > 0 && (
            <View style={[styles.unreadBadge, { backgroundColor: '#ef4444' }]}>
              <Text style={styles.unreadText}>{unreadCount}</Text>
            </View>
          )}
        </View>
        <TouchableOpacity style={[styles.settingsButton, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]} >
          <Settings size={20} color={colors.switchLink} />
        </TouchableOpacity>
      </View>

      <View style={styles.actionBar}>
        <TouchableOpacity style={[styles.markAllButton, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]} onPress={markAllAsRead}>
          <Check size={16} color={colors.switchLink} />
          <Text style={[styles.markAllText, { color: colors.switchLink }]}>Mark all as read</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 20 }}
      >
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <TouchableOpacity
              key={notification.id}
              style={[
                styles.notificationCard,
                { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder, borderWidth: 1 },
                !notification.isRead && styles.unreadNotification
              ]}
              onPress={() => handleNotificationPress(notification)}
            >
              <View style={styles.notificationContent}>
                <View style={styles.notificationHeader}>
                  <View style={styles.iconContainer}>
                    {getNotificationIcon(notification.type)}
                  </View>
                  <View style={styles.notificationInfo}>
                    <Text style={[
                      styles.notificationTitle,
                      { color: notification.isRead ? colors.cardSubtitle : colors.cardTitle },
                      !notification.isRead && styles.unreadTitle
                    ]}>
                      {notification.title}
                    </Text>
                    <Text style={[styles.notificationMessage, { color: colors.cardSubtitle }]}>
                      {notification.message}
                    </Text>
                    <View style={styles.notificationMeta}>
                      <Text style={[styles.timestamp, { color: colors.cardSubtitle }]}>
                        {formatTimestamp(notification.timestamp)}
                      </Text>
                      {notification.circle && (
                        <>
                          <Text style={[styles.metaSeparator, { color: colors.cardSubtitle }]}>•</Text>
                          <Text style={[styles.circle, { color: colors.switchLink }]}>{notification.circle}</Text>
                        </>
                      )}
                    </View>
                  </View>
                  
                  {!notification.isRead && (
                    <View style={[styles.unreadDot, { backgroundColor: colors.switchLink }]} />
                  )}
                </View>

                {notification.actionRequired && (
                  <View style={[styles.actionSection, { borderTopColor: colors.cardBorder }]}>
                    <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.inputBackground }]} activeOpacity={0.7}>
                      <Text style={[styles.actionButtonText, { color: colors.switchLink }]}>Take Action</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteNotification(notification.id)}
              >
                <X size={16} color={colors.cardSubtitle} />
              </TouchableOpacity>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Bell size={48} color={colors.cardBorder} />
            <Text style={[styles.emptyTitle, { color: colors.cardTitle }]}>No notifications</Text>
            <Text style={[styles.emptyDescription, { color: colors.cardSubtitle }]}>
              You're all caught up! Notifications about your circles and contributions will appear here.
            </Text>
          </View>
        )}
      </ScrollView>

      <View style={[styles.settingsSection, { backgroundColor: colors.cardBackground, borderTopColor: colors.cardBorder, borderTopWidth: 1 }]}>
        <Text style={[styles.settingsTitle, { color: colors.cardTitle }]}>Notification Preferences</Text>
        
        <View style={[styles.settingItem, { borderBottomColor: colors.cardBorder }]}>
          <View style={styles.settingInfo}>
            <Text style={[styles.settingLabel, { color: colors.cardTitle }]}>Contribution Reminders</Text>
            <Text style={[styles.settingDescription, { color: colors.cardSubtitle }]}>Get notified before contributions are due</Text>
          </View>
          <Switch
            value={notificationSettings.contributionReminders}
            onValueChange={(value) =>
              setNotificationSettings(prev => ({
                ...prev,
                contributionReminders: value
              }))
            }
            trackColor={{ false: colors.cardBorder, true: colors.switchLink }}
            thumbColor={notificationSettings.contributionReminders ? colors.buttonText : colors.cardBorder}
          />
        </View>

        <View style={[styles.settingItem, { borderBottomColor: colors.cardBorder }]}>
          <View style={styles.settingInfo}>
            <Text style={[styles.settingLabel, { color: colors.cardTitle }]}>Payout Alerts</Text>
            <Text style={[styles.settingDescription, { color: colors.cardSubtitle }]}>Get notified when you receive payouts</Text>
          </View>
          <Switch
            value={notificationSettings.payoutAlerts}
            onValueChange={(value) =>
              setNotificationSettings(prev => ({
                ...prev,
                payoutAlerts: value
              }))
            }
            trackColor={{ false: colors.cardBorder, true: colors.switchLink }}
            thumbColor={notificationSettings.payoutAlerts ? colors.buttonText : colors.cardBorder}
          />
        </View>

        <View style={[styles.settingItem, { borderBottomColor: colors.cardBorder }]}>
          <View style={styles.settingInfo}>
            <Text style={[styles.settingLabel, { color: colors.cardTitle }]}>Round Updates</Text>
            <Text style={[styles.settingDescription, { color: colors.cardSubtitle }]}>Get notified about new rounds and schedule changes</Text>
          </View>
          <Switch
            value={notificationSettings.roundUpdates}
            onValueChange={(value) =>
              setNotificationSettings(prev => ({
                ...prev,
                roundUpdates: value
              }))
            }
            trackColor={{ false: colors.cardBorder, true: colors.switchLink }}
            thumbColor={notificationSettings.roundUpdates ? colors.buttonText : colors.cardBorder}
          />
        </View>

        <View style={[styles.settingItem, { borderBottomColor: colors.cardBorder }]}>
          <View style={styles.settingInfo}>
            <Text style={[styles.settingLabel, { color: colors.cardTitle }]}>Member Activity</Text>
            <Text style={[styles.settingDescription, { color: colors.cardSubtitle }]}>Get notified when members join or leave circles</Text>
          </View>
          <Switch
            value={notificationSettings.memberActivity}
            onValueChange={(value) =>
              setNotificationSettings(prev => ({
                ...prev,
                memberActivity: value
              }))
            }
            trackColor={{ false: colors.cardBorder, true: colors.switchLink }}
            thumbColor={notificationSettings.memberActivity ? colors.buttonText : colors.cardBorder}
          />
        </View>
      </View>

      <NotificationDetailModal 
        isVisible={detailModalVisible}
        onClose={() => setDetailModalVisible(false)}
        notification={selectedNotification}
        markAsRead={markAsRead}
        colors={colors}
        insets={insets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  unreadBadge: {
    backgroundColor: '#ef4444',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 8,
    minWidth: 20,
    alignItems: 'center',
  },
  unreadText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  actionBar: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  markAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-end',
    borderWidth: 1,
  },
  markAllText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  notificationsList: {
    flex: 1,
  },
  notificationCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2.22,
    elevation: 3,
  },
  unreadNotification: {
    borderLeftWidth: 4,
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconContainer: {
    marginRight: 12,
    marginTop: 2,
  },
  notificationInfo: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  unreadTitle: {
    fontWeight: 'bold',
  },
  notificationMessage: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  notificationMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timestamp: {
    fontSize: 12,
  },
  metaSeparator: {
    fontSize: 12,
    marginHorizontal: 6,
  },
  circle: {
    fontSize: 12,
    fontWeight: '500',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 8,
    marginTop: 8,
  },
  actionSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    padding: 8,
    alignSelf: 'flex-start',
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
    paddingHorizontal: 20,
  },
  settingsSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100,
  },
  settingsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
  },
  modalContainer: {
    flex: 1,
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
    paddingTop: 20,
  },
  notificationDetailCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  detailTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  detailMessage: {
    fontSize: 16,
    lineHeight: 24,
    marginTop: 16,
  },
  modalMarkReadButton: {
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
    marginHorizontal: 20,
  },
  modalMarkReadText: {
    fontSize: 16,
    fontWeight: '600',
  },
});