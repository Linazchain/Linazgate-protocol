'use client';
/**
 * Notifications Screen
 *
 * Grouped by Today / Earlier.
 * All state from useUserStore — marks read, removes, mark-all.
 * Types: price_alert | trade_fill | news
 */
import React from 'react';
import { IconBellOff, IconChecks } from '@tabler/icons-react';
import { NotificationCard } from '@/components/patterns/notifications';
import { Text, Spacer, Divider } from '@/components/primitives';
import { EmptyState } from '@/components/ui/EmptyState';
import { useUserStore } from '@/store';

const isToday = (ts: number) => {
  const d = new Date(ts);
  const n = new Date();
  return d.getDate() === n.getDate() &&
         d.getMonth() === n.getMonth() &&
         d.getFullYear() === n.getFullYear();
};

export default function NotificationsPage() {
  const { notifications, unreadCount, markRead, markAllRead, removeNotification } = useUserStore();

  const today   = notifications.filter(n => isToday(n.timestamp));
  const earlier = notifications.filter(n => !isToday(n.timestamp));

  if (!notifications.length) return (
    <EmptyState
      icon={<IconBellOff size={28} stroke={1.5} />}
      title="No notifications"
      description="Price alerts, trade fills and news will appear here"
    />
  );

  return (
    <div>
      {/* Header action */}
      {unreadCount > 0 && (
        <div className="flex items-center justify-between px-4 py-3">
          <Text variant="caption" color="tertiary">{unreadCount} unread</Text>
          <button onClick={markAllRead}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-colors"
            style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.08)', color:'var(--text-secondary)' }}>
            <IconChecks size={14} stroke={2}/>
            <Text variant="caption" color="secondary">Mark all read</Text>
          </button>
        </div>
      )}

      {/* Today */}
      {today.length > 0 && (
        <>
          <div className="px-4 py-2" style={{ borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
            <Text variant="caption" color="tertiary" style={{ textTransform:'uppercase', letterSpacing:'0.08em' }}>
              Today
            </Text>
          </div>
          {today.map(n => (
            <NotificationCard
              key={n.id} notif={n}
              onRead={markRead} onRemove={removeNotification}
            />
          ))}
        </>
      )}

      {/* Earlier */}
      {earlier.length > 0 && (
        <>
          <div className="px-4 py-2" style={{ borderBottom:'1px solid rgba(255,255,255,0.06)', borderTop:'1px solid rgba(255,255,255,0.06)' }}>
            <Text variant="caption" color="tertiary" style={{ textTransform:'uppercase', letterSpacing:'0.08em' }}>
              Earlier
            </Text>
          </div>
          {earlier.map(n => (
            <NotificationCard
              key={n.id} notif={n}
              onRead={markRead} onRemove={removeNotification}
            />
          ))}
        </>
      )}

      <Spacer size="4" />
    </div>
  );
}
