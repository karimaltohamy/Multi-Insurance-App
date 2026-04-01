import { api } from '../axiosClient';
import {
  Notification,
  NotificationType,
  ApiResponse,
  PaginatedResponse,
} from '../../../types';

export interface GetNotificationsParams {
  page?: number;
  limit?: number;
  read?: boolean;
  type?: NotificationType;
}

export interface RegisterPushTokenRequest {
  token: string;
  platform: 'ios' | 'android' | 'web';
}

export const notificationService = {
  /**
   * Get user's notifications
   */
  getNotifications: async (params?: GetNotificationsParams): Promise<ApiResponse<PaginatedResponse<Notification>>> => {
    return api.get<ApiResponse<PaginatedResponse<Notification>>>('/notifications', { params });
  },

  /**
   * Get notification by ID
   */
  getNotificationById: async (id: string): Promise<ApiResponse<Notification>> => {
    return api.get<ApiResponse<Notification>>(`/notifications/${id}`);
  },

  /**
   * Mark notification as read
   */
  markAsRead: async (id: string): Promise<ApiResponse<Notification>> => {
    return api.patch<ApiResponse<Notification>>(`/notifications/${id}/read`);
  },

  /**
   * Mark all notifications as read
   */
  markAllAsRead: async (): Promise<ApiResponse<void>> => {
    return api.post<ApiResponse<void>>('/notifications/read-all');
  },

  /**
   * Get unread notification count
   */
  getUnreadCount: async (): Promise<ApiResponse<{ count: number }>> => {
    return api.get<ApiResponse<{ count: number }>>('/notifications/unread-count');
  },

  /**
   * Delete notification
   */
  deleteNotification: async (id: string): Promise<ApiResponse<void>> => {
    return api.delete<ApiResponse<void>>(`/notifications/${id}`);
  },

  /**
   * Clear all notifications
   */
  clearAllNotifications: async (): Promise<ApiResponse<void>> => {
    return api.delete<ApiResponse<void>>('/notifications');
  },

  /**
   * Register push notification token
   */
  registerPushToken: async (data: RegisterPushTokenRequest): Promise<ApiResponse<void>> => {
    return api.post<ApiResponse<void>>('/notifications/push-token', data);
  },

  /**
   * Unregister push notification token
   */
  unregisterPushToken: async (): Promise<ApiResponse<void>> => {
    return api.delete<ApiResponse<void>>('/notifications/push-token');
  },

  /**
   * Get notification preferences
   */
  getPreferences: async (): Promise<ApiResponse<any>> => {
    return api.get<ApiResponse<any>>('/notifications/preferences');
  },

  /**
   * Update notification preferences
   */
  updatePreferences: async (preferences: any): Promise<ApiResponse<any>> => {
    return api.patch<ApiResponse<any>>('/notifications/preferences', preferences);
  },
};
