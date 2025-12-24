export const APP_CONFIG = {
  // Financial Settings
  MINIMUM_CONTRIBUTION: 100, // $1.00
  MAXIMUM_CONTRIBUTION: 100000, // $1000.00
  PLATFORM_FEE_PERCENTAGE: 2.5, // 2.5%
  
  // Circle Settings
  MIN_CIRCLE_SIZE: 3,
  MAX_CIRCLE_SIZE: 50,
  
  // Notification Settings
  CONTRIBUTION_REMINDER_DAYS: [7, 3, 1], // Days before due date
  PAYOUT_NOTIFICATION_ADVANCE_DAYS: 1,
  
  // Payment Settings
  SUPPORTED_CURRENCIES: ['USD', 'EUR', 'GBP', 'CAD'],
  DEFAULT_CURRENCY: 'USD',
  
  // Algorithm Settings
  DEFAULT_ALGORITHM: 'creditScore',
  RELIABILITY_SCORE_THRESHOLD: 70, // Minimum score to join premium circles
  
  // App Settings
  AUTO_LOGOUT_MINUTES: 30,
  MAX_FAILED_ATTEMPTS: 3,
  SESSION_TIMEOUT_MINUTES: 120,
} as const;

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  CANCELLED: 'cancelled',
} as const;

export const CIRCLE_STATUS = {
  DRAFT: 'draft',
  ACTIVE: 'active',
  PAUSED: 'paused',
  COMPLETED: 'completed',
} as const;

export const MEMBER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  REMOVED: 'removed',
} as const;

export const NOTIFICATION_TYPES = {
  CONTRIBUTION_DUE: 'contribution_due',
  PAYOUT_RECEIVED: 'payout_received',
  ROUND_STARTED: 'round_started',
  MEMBER_JOINED: 'member_joined',
  PAYMENT_FAILED: 'payment_failed',
  CIRCLE_FULL: 'circle_full',
} as const;

export const TRANSACTION_TYPES = {
  CONTRIBUTION: 'contribution',
  PAYOUT: 'payout',
  FEE: 'fee',
  REFUND: 'refund',
} as const;

export const COLORS = {
  primary: '#2563eb',
  secondary: '#059669',
  accent: '#f59e0b',
  danger: '#ef4444',
  warning: '#f59e0b',
  success: '#10b981',
  info: '#3b82f6',
  light: '#f9fafb',
  dark: '#111827',
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
} as const;

export const FONTS = {
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  weights: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 40,
  '3xl': 48,
} as const;

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
} as const;

export const API_ENDPOINTS = {
  AUTH: '/auth',
  USERS: '/users',
  CIRCLES: '/circles',
  TRANSACTIONS: '/transactions',
  NOTIFICATIONS: '/notifications',
  ALGORITHMS: '/algorithms',
  PAYMENTS: '/payments',
} as const;

export const STORAGE_KEYS = {
  USER_TOKEN: '@real_savers_token',
  USER_DATA: '@real_savers_user',
  BIOMETRIC_ENABLED: '@real_savers_biometric',
  NOTIFICATION_SETTINGS: '@real_savers_notifications',
  ONBOARDING_COMPLETED: '@real_savers_onboarding',
} as const;

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Please check your internet connection and try again',
  SERVER_ERROR: 'Something went wrong on our end. Please try again later',
  VALIDATION_ERROR: 'Please check your input and try again',
  AUTHENTICATION_ERROR: 'Please sign in again to continue',
  PAYMENT_ERROR: 'Payment could not be processed. Please try again',
  INSUFFICIENT_FUNDS: 'Insufficient funds. Please add money to your account',
} as const;

export const SUCCESS_MESSAGES = {
  CONTRIBUTION_SUCCESS: 'Your contribution has been processed successfully',
  PAYOUT_SUCCESS: 'Payout has been sent to your account',
  CIRCLE_CREATED: 'Circle has been created successfully',
  MEMBER_ADDED: 'Member has been added to the circle',
  PROFILE_UPDATED: 'Your profile has been updated',
  PAYMENT_METHOD_ADDED: 'Payment method has been added successfully',
} as const;