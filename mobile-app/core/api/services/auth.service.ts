import { api } from '../axiosClient';
import {
  User,
  AuthTokens,
  LoginCredentials,
  RegisterData,
  ApiResponse,
} from '../../../types';

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}

export interface RegisterResponse {
  user: User;
  tokens: AuthTokens;
}

export interface OTPVerificationRequest {
  email: string;
  otp: string;
}

export const authService = {
  /**
   * Login user with email and password
   */
  login: async (credentials: LoginCredentials): Promise<ApiResponse<LoginResponse>> => {
    return api.post<ApiResponse<LoginResponse>>('/auth/login', credentials);
  },

  /**
   * Register new user
   */
  register: async (data: RegisterData): Promise<ApiResponse<RegisterResponse>> => {
    return api.post<ApiResponse<RegisterResponse>>('/auth/register', data);
  },

  /**
   * Send OTP to user's email
   */
  sendOTP: async (email: string): Promise<ApiResponse<void>> => {
    return api.post<ApiResponse<void>>('/auth/send-otp', { email });
  },

  /**
   * Verify OTP code
   */
  verifyOTP: async (data: OTPVerificationRequest): Promise<ApiResponse<LoginResponse>> => {
    return api.post<ApiResponse<LoginResponse>>('/auth/verify-otp', data);
  },

  /**
   * Refresh access token
   */
  refreshToken: async (refreshToken: string): Promise<ApiResponse<AuthTokens>> => {
    return api.post<ApiResponse<AuthTokens>>('/auth/refresh', { refreshToken });
  },

  /**
   * Logout user
   */
  logout: async (): Promise<ApiResponse<void>> => {
    return api.post<ApiResponse<void>>('/auth/logout');
  },

  /**
   * Request password reset
   */
  requestPasswordReset: async (email: string): Promise<ApiResponse<void>> => {
    return api.post<ApiResponse<void>>('/auth/forgot-password', { email });
  },

  /**
   * Reset password with token
   */
  resetPassword: async (token: string, newPassword: string): Promise<ApiResponse<void>> => {
    return api.post<ApiResponse<void>>('/auth/reset-password', { token, newPassword });
  },

  /**
   * Get current user profile
   */
  getCurrentUser: async (): Promise<ApiResponse<User>> => {
    return api.get<ApiResponse<User>>('/auth/me');
  },

  /**
   * Update current user profile
   */
  updateProfile: async (updates: Partial<User>): Promise<ApiResponse<User>> => {
    return api.patch<ApiResponse<User>>('/auth/profile', updates);
  },

  /**
   * Change password
   */
  changePassword: async (currentPassword: string, newPassword: string): Promise<ApiResponse<void>> => {
    return api.post<ApiResponse<void>>('/auth/change-password', {
      currentPassword,
      newPassword,
    });
  },
};
