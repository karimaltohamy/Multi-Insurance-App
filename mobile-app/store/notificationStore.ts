import { create } from 'zustand';
import { Notification } from '../types';

interface NotificationState {
  unreadCount: number;
  notifications: Notification[];
}

interface NotificationActions {
  setNotifications: (notifications: Notification[]) => void;
  addNotification: (notification: Notification) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
  updateUnreadCount: () => void;
}

type NotificationStore = NotificationState & NotificationActions;

const initialState: NotificationState = {
  unreadCount: 0,
  notifications: [],
};

export const useNotificationStore = create<NotificationStore>((set, get) => ({
  ...initialState,

  setNotifications: (notifications) =>
    set({
      notifications,
      unreadCount: notifications.filter((n) => !n.read).length,
    }),

  addNotification: (notification) =>
    set((state) => ({
      notifications: [notification, ...state.notifications],
      unreadCount: notification.read ? state.unreadCount : state.unreadCount + 1,
    })),

  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    })),

  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    })),

  clearNotifications: () =>
    set({
      ...initialState,
    }),

  updateUnreadCount: () =>
    set((state) => ({
      unreadCount: state.notifications.filter((n) => !n.read).length,
    })),
}));

// Selectors
export const selectUnreadCount = (state: NotificationStore) => state.unreadCount;
export const selectNotifications = (state: NotificationStore) => state.notifications;
export const selectUnreadNotifications = (state: NotificationStore) =>
  state.notifications.filter((n) => !n.read);
