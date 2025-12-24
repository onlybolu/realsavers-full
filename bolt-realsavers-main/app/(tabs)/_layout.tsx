import { Tabs } from 'expo-router';
import {
  Home,
  Users,
  DollarSign,
  Bell,
  User,
  LayoutDashboard,
  Wallet,
} from 'lucide-react-native';
import { StatusBar, StyleSheet, useColorScheme } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const tabColors = {
    background: isDark ? '#0a0f18' : '#ffffff',
    border: isDark ? 'rgba(255, 255, 255, 0.1)' : '#e5e7eb',
    active: isDark ? '#00bfff' : '#6a0dad', 
    inactive: isDark ? '#aaaaaa' : '#6b7280',
  };

  // @ts-ignore
  return (
    <>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: tabColors.active,
          tabBarInactiveTintColor: tabColors.inactive,
          tabBarStyle: {
            ...styles.tabBar,
            backgroundColor: tabColors.background,
            borderTopColor: tabColors.border,
          },
          tabBarLabelStyle: styles.tabBarLabel,
        }}
      >
        <Tabs.Screen
          name="Dashboard"
          options={{
            title: 'Dashboard',
            tabBarIcon: ({ size, color }) => (
              // <LayoutDashboard size={size} color={color} />
               <Home size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="circles"
          options={{
            title: 'My Circles',
            tabBarIcon: ({ size, color }) => (
              <Users size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="transactions"
          options={{
            title: 'Transactions',
            tabBarIcon: ({ size, color }) => (
              <Wallet size={size} color={color} />
              // Alternative: <DollarSign size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="notifications"
          options={{
            title: 'Alerts',
            tabBarIcon: ({ size, color }) => (
              <Bell size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ size, color }) => (
              <User size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1,
    paddingTop: 10,
    paddingBottom: 12,
    height: 100,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
  },
});