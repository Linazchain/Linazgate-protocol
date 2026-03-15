import { create } from 'zustand';
import type { User, AppNotification, UserPreferences } from '@/types/user';
import { MOCK_USER, MOCK_NOTIFICATIONS } from '@/lib/mock-data/user';

interface UserState {
  user:              User;
  notifications:     AppNotification[];
  unreadCount:       number;
  isLoading:         boolean;

  updatePreferences: (p: Partial<UserPreferences>) => void;
  markRead:          (id: string) => void;
  markAllRead:       () => void;
  removeNotification:(id: string) => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  user:          MOCK_USER,
  notifications: MOCK_NOTIFICATIONS,
  unreadCount:   MOCK_NOTIFICATIONS.filter(n => !n.read).length,
  isLoading:     false,

  updatePreferences: (prefs) =>
    set(s => ({
      user: { ...s.user, preferences: { ...s.user.preferences, ...prefs } },
    })),

  markRead: (id) =>
    set(s => {
      const notifications = s.notifications.map(n =>
        n.id === id ? { ...n, read: true } : n
      );
      return { notifications, unreadCount: notifications.filter(n => !n.read).length };
    }),

  markAllRead: () =>
    set(s => ({
      notifications: s.notifications.map(n => ({ ...n, read: true })),
      unreadCount:   0,
    })),

  removeNotification: (id) =>
    set(s => {
      const notifications = s.notifications.filter(n => n.id !== id);
      return { notifications, unreadCount: notifications.filter(n => !n.read).length };
    }),
}));
