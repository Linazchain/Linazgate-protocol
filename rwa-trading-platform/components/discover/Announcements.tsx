'use client';
import React from 'react';
import { Megaphone, AlertCircle, Info } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

type AnnType = 'listing' | 'maintenance' | 'update';
type Priority = 'high' | 'medium' | 'low';

interface Announcement {
  id: string; title: string; body: string; type: AnnType;
  priority: Priority; date: string;
}

const ANNOUNCEMENTS: Announcement[] = [
  { id: '1', title: 'New Listing: Carbon Credits Token (CRBN)', body: 'CRBN/USDT trading pairs will go live on March 10, 2026 at 12:00 UTC.', type: 'listing', priority: 'high', date: 'Mar 8, 2026' },
  { id: '2', title: 'Scheduled Maintenance — March 12', body: 'The platform will be unavailable from 02:00–04:00 UTC for infrastructure upgrades.', type: 'maintenance', priority: 'medium', date: 'Mar 7, 2026' },
  { id: '3', title: 'App Update v1.2.0 Available', body: 'New features: portfolio analytics, improved order book, and performance enhancements.', type: 'update', priority: 'low', date: 'Mar 6, 2026' },
];

const typeConfig: Record<AnnType, { icon: React.ReactNode; variant: 'success' | 'warning' | 'info' }> = {
  listing:     { icon: <Megaphone className="w-4 h-4" />,   variant: 'success' },
  maintenance: { icon: <AlertCircle className="w-4 h-4" />, variant: 'warning' },
  update:      { icon: <Info className="w-4 h-4" />,        variant: 'info' },
};

const priorityBorder: Record<Priority, string> = {
  high:   'border-l-4 border-l-emerald-500',
  medium: 'border-l-4 border-l-amber-500',
  low:    'border-l-4 border-l-midnight-600',
};

export const Announcements: React.FC = () => (
  <div className="space-y-3 px-4">
    {ANNOUNCEMENTS.map(ann => {
      const cfg = typeConfig[ann.type];
      return (
        <div key={ann.id} className={`p-4 rounded-2xl bg-midnight-800/60 border border-midnight-700 ${priorityBorder[ann.priority]}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className={`text-${cfg.variant === 'success' ? 'emerald' : cfg.variant === 'warning' ? 'amber' : 'azure'}-400`}>
                {cfg.icon}
              </div>
              <Badge variant={cfg.variant} size="sm">{ann.type.charAt(0).toUpperCase() + ann.type.slice(1)}</Badge>
            </div>
            <span className="text-[10px] text-charcoal-600">{ann.date}</span>
          </div>
          <p className="text-sm font-semibold text-charcoal-100 mb-1">{ann.title}</p>
          <p className="text-xs text-charcoal-500 leading-relaxed">{ann.body}</p>
        </div>
      );
    })}
  </div>
);
export default Announcements;
