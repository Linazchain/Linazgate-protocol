import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MOCK_NOTIFICATIONS, MOCK_USER } from '@/lib/mock-data';

interface Preferences {
  currency?:    string;
  language?:    string;
  biometrics?:  boolean;
  notifications?: {
    priceAlerts?: boolean;
    tradeFills?:  boolean;
    news?:        boolean;
  };
}

interface UserState {
  user:           typeof MOCK_USER;
  notifications:  typeof MOCK_NOTIFICATIONS;
  unreadCount:    number;
  linkedWallets:  { address: string; label: string; chain: string }[];
  preferences:    Preferences;
  setPreference:  (key: string, value: any) => void;
  markRead:       (id: string) => void;
  markAllRead:    () => void;
  removeNotif:    (id: string) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user:          MOCK_USER,
      notifications: MOCK_NOTIFICATIONS,
      unreadCount:   MOCK_NOTIFICATIONS.filter(n => !n.read).length,
      linkedWallets: [
        { address: '0xD1F3b0873EC71D1b35D89eDfF6555c01C67520eD', label: 'Main Wallet', chain: 'Polygon' },
      ],
      preferences: {
        currency:    'USD',
        language:    'en',
        biometrics:  false,
        notifications: { priceAlerts: true, tradeFills: true, news: false },
      },

      setPreference: (key, value) =>
        set(s => ({ preferences: { ...s.preferences, [key]: value } })),

      markRead: (id) =>
        set(s => {
          const notifications = s.notifications.map(n => n.id === id ? { ...n, isRead: true } : n);
          return { notifications, unreadCount: notifications.filter(n => !n.read).length };
        }),

      markAllRead: () =>
        set(s => ({
          notifications: s.notifications.map(n => ({ ...n, isRead: true })),
          unreadCount: 0,
        })),

      removeNotif: (id) =>
        set(s => {
          const notifications = s.notifications.filter(n => n.id !== id);
          return { notifications, unreadCount: notifications.filter(n => !n.read).length };
        }),
    }),
    { name: 'linaz-user', partialize: s => ({ preferences: s.preferences }) }
  )
);
