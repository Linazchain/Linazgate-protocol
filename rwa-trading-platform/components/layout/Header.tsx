'use client';
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { IconBell, IconChevronLeft, IconSearch } from '@tabler/icons-react';
import { Text } from '@/components/primitives';
import { useUserStore } from '@/store';

export interface HeaderProps {
  variant?:  'home' | 'page' | 'transparent';
  title?:    string;
  notificationCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  variant = 'home', title, notificationCount = 0,
}) => {
  const router = useRouter();
  const { user } = useUserStore();
  const initial = (user?.name ?? 'L').slice(0,1).toUpperCase();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-sticky"
      style={{
        background:            'rgba(31,32,34,0.92)',
        backdropFilter:        'blur(20px) saturate(160%)',
        WebkitBackdropFilter:  'blur(20px) saturate(160%)',
        borderBottom:          '1px solid rgba(255,255,255,0.06)',
        paddingTop:            'env(safe-area-inset-top, 0px)',
      }}
    >
      <div className="flex items-center h-14 px-4 gap-3">
        {/* Left — back button or logo */}
        {variant === 'page' ? (
          <button
            onClick={() => router.back()}
            className="w-9 h-9 flex items-center justify-center rounded-xl transition-colors"
            style={{ color:'var(--text-muted)', background:'rgba(255,255,255,0.06)' }}
            aria-label="Go back"
          >
            <IconChevronLeft size={20} stroke={1.75}/>
          </button>
        ) : (
          <Link href="/home" className="flex items-center gap-2 flex-shrink-0" aria-label="Linaz home">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background:'var(--text-primary)' }}>
              <span style={{ color:'var(--bg-base)', fontWeight:700, fontSize:12 }}>L</span>
            </div>
            <span className="text-xl font-semibold tracking-[-0.01em] leading-[28px] text-neutral-50">
              Linaz
            </span>
          </Link>
        )}

        {/* Title for page variant */}
        {variant === 'page' && title && (
          <Text variant="title" color="primary" as="h1">{title}</Text>
        )}

        <span style={{ flex:1 }} aria-hidden />

        {/* Notifications */}
        <Link href="/notifications"
          className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/06"
          style={{ color:'var(--text-muted)' }}
          aria-label={`Notifications${notificationCount > 0 ? `, ${notificationCount} unread` : ''}`}
        >
          <IconBell size={20} stroke={1.75}/>
          {notificationCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
              style={{ background:'var(--loss)' }} aria-hidden />
          )}
        </Link>

        {/* Avatar → profile */}
        <Link href="/profile"
          className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.12)' }}
          aria-label="Profile and settings"
        >
          <span className="text-sm font-semibold tracking-[0] leading-[18px] text-neutral-50">
            {initial}
          </span>
        </Link>
      </div>
    </header>
  );
};
export default Header;
