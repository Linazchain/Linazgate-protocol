'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import {
  IconBellRinging, IconArrowsLeftRight,
  IconChartLine, IconX, IconBell,
} from '@tabler/icons-react';
import { Text } from '@/components/primitives';
import type { AppNotification } from '@/types/user';

const TYPE_META = {
  price_alert: { icon:<IconChartLine       size={16} stroke={1.75}/>, color:'var(--warning)' },
  trade_fill:  { icon:<IconArrowsLeftRight size={16} stroke={1.75}/>, color:'var(--profit)'  },
  news:        { icon:<IconBellRinging     size={16} stroke={1.75}/>, color:'var(--info)'    },
};

const relTime = (ts: number) => {
  const d = Date.now() - ts;
  if (d < 3600000)  return `${Math.floor(d/60000)}m ago`;
  if (d < 86400000) return `${Math.floor(d/3600000)}h ago`;
  return `${Math.floor(d/86400000)}d ago`;
};

interface NotificationCardProps {
  notif:    AppNotification;
  onRead:   (id: string) => void;
  onRemove: (id: string) => void;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({
  notif: n, onRead, onRemove,
}) => {
  const router = useRouter();
 const meta = TYPE_META[n.type as keyof typeof TYPE_META] || {
  icon: <IconBell size={16} stroke={1.75} />,
  color: 'var(--secondary)',
};

  const handlePress = () => {
    onRead(n.id);
    if (n.assetId) router.push(`/asset/${n.assetId}`);
  };

  return (
    <div
      className="flex items-start gap-3 px-4 py-4 transition-colors"
      style={{
        borderBottom:  '1px solid rgba(255,255,255,0.05)',
        background:    n.read ? 'transparent' : 'rgba(255,255,255,0.02)',
      }}
    >
      {/* Unread dot */}
      <span className="mt-1.5 flex-shrink-0">
        <span className="block w-2 h-2 rounded-full"
          style={{ background: n.read ? 'transparent' : meta.color }} />
      </span>

      {/* Icon */}
      <span className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background:`${meta.color}15`, color:meta.color, border:`1px solid ${meta.color}25` }}>
        {meta.icon}
      </span>

      {/* Content */}
      <button className="flex-1 text-left min-w-0" onClick={handlePress}>
        <Text variant="smallSemi" color={n.read ? 'secondary' : 'primary'}>{n.title}</Text>
        <Text variant="caption" color="tertiary" className="mt-0.5">{n.body}</Text>
        <Text variant="micro" color="tertiary" className="mt-1">{relTime(n.timestamp)}</Text>
      </button>

      {/* Dismiss */}
      <button onClick={() => onRemove(n.id)}
        className="flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg transition-colors hover:bg-white/06 mt-0.5"
        style={{ color:'var(--text-muted)' }} aria-label="Dismiss">
        <IconX size={14} stroke={2} />
      </button>
    </div>
  );
};
export default NotificationCard;
