// Global type definitions for the application

// User types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

// Insurance types
export enum InsuranceType {
  HEALTH = 'HEALTH',
  CAR = 'CAR',
  TRAVEL = 'TRAVEL',
  LIFE = 'LIFE',
}

export interface InsurancePlan {
  id: string;
  name: string;
  type: InsuranceType;
  description: string;
  coverageAmount: number;
  premium: number;
  duration: number; // in months
  features: string[];
  createdAt: string;
  updatedAt: string;
}

// Policy types
export enum PolicyStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED',
  PENDING = 'PENDING',
}

export interface Policy {
  id: string;
  userId: string;
  planId: string;
  plan?: InsurancePlan;
  status: PolicyStatus;
  startDate: string;
  endDate: string;
  premium: number;
  coverageAmount: number;
  createdAt: string;
  updatedAt: string;
}

// Claim types
export enum ClaimStatus {
  SUBMITTED = 'SUBMITTED',
  UNDER_REVIEW = 'UNDER_REVIEW',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  PAID = 'PAID',
}

export interface Claim {
  id: string;
  policyId: string;
  policy?: Policy;
  status: ClaimStatus;
  amount: number;
  description: string;
  documents: ClaimDocument[];
  submittedAt: string;
  reviewedAt?: string;
  paidAt?: string;
  rejectionReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClaimDocument {
  id: string;
  claimId: string;
  documentType: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  uploadedAt: string;
}

// Payment types
export enum PaymentStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
}

export enum PaymentMethod {
  CREDIT_CARD = 'CREDIT_CARD',
  DEBIT_CARD = 'DEBIT_CARD',
  BANK_TRANSFER = 'BANK_TRANSFER',
  MOBILE_MONEY = 'MOBILE_MONEY',
}

export interface Payment {
  id: string;
  policyId: string;
  userId: string;
  amount: number;
  status: PaymentStatus;
  method: PaymentMethod;
  transactionId?: string;
  description: string;
  paidAt?: string;
  createdAt: string;
  updatedAt: string;
}

// Notification types
export enum NotificationType {
  CLAIM_UPDATE = 'CLAIM_UPDATE',
  PAYMENT_REMINDER = 'PAYMENT_REMINDER',
  POLICY_EXPIRY = 'POLICY_EXPIRY',
  GENERAL = 'GENERAL',
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  metadata?: Record<string, any>;
  createdAt: string;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Auth types
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
}

export interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
}
