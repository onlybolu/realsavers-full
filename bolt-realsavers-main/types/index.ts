export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  totalSavings: number;
  circlesJoined: number;
  successfulPayouts: number;
  reliabilityScore: number;
  createdAt: string;
  updatedAt: string;
}

export interface Circle {
  id: string;
  name: string;
  description: string;
  creatorId: string;
  totalMembers: number;
  maxMembers: number;
  monthlyContribution: number;
  startDate: string;
  status: 'draft' | 'active' | 'paused' | 'completed';
  currentRound: number;
  totalRounds: number;
  nextPayoutDate?: string;
  totalAmount: number;
  algorithm: 'sequential' | 'random' | 'credit_score' | 'lottery';
  members: CircleMember[];
  rounds: Round[];
  createdAt: string;
  updatedAt: string;
}

export interface CircleMember {
  id: string;
  circleId: string;
  userId: string;
  joinedAt: string;
  status: 'active' | 'inactive' | 'removed';
  payoutOrder: number;
  contributionStatus: 'current' | 'missed' | 'late';
  totalContributed: number;
  receivedPayout: boolean;
  payoutDate?: string;
  reliabilityScore: number;
}

export interface Round {
  id: string;
  circleId: string;
  roundNumber: number;
  startDate: string;
  endDate: string;
  payoutDate: string;
  payoutRecipientId: string;
  status: 'upcoming' | 'active' | 'completed' | 'cancelled';
  contributions: Contribution[];
  totalCollected: number;
  payoutAmount: number;
  algorithmUsed: string;
}

export interface Contribution {
  id: string;
  roundId: string;
  circleId: string;
  userId: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'pending' | 'completed' | 'overdue' | 'failed';
  paymentMethod: string;
  transactionId?: string;
  notes?: string;
}

export interface Transaction {
  id: string;
  userId: string;
  circleId?: string;
  roundId?: string;
  type: 'contribution' | 'payout' | 'fee' | 'refund';
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  paymentMethod: string;
  description: string;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'contribution_due' | 'payout_received' | 'round_started' | 'member_joined' | 'payment_failed' | 'circle_full';
  title: string;
  message: string;
  data?: Record<string, any>;
  isRead: boolean;
  actionRequired: boolean;
  createdAt: string;
  expiresAt?: string;
}

export interface PaymentMethod {
  id: string;
  userId: string;
  type: 'card' | 'bank_account' | 'mobile_money';
  last4: string;
  brand?: string;
  expiryMonth?: number;
  expiryYear?: number;
  isDefault: boolean;
  isActive: boolean;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface Algorithm {
  name: string;
  description: string;
  parameters?: Record<string, any>;
  canUse: (circle: Circle) => boolean;
  calculateOrder: (circle: Circle, members: CircleMember[]) => number[];
}

export interface AppConfig {
  minimumContribution: number;
  maximumContribution: number;
  platformFeePercentage: number;
  maxCircleSize: number;
  contributionReminderDays: number[];
  supportedCurrencies: string[];
  supportedPaymentMethods: string[];
}