'use client';
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { IconChevronLeft, IconBell } from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';

export interface HeaderProps {
  variant?:           'home' | 'page' | 'transparent';
  title?:             string;
  onBack?:            () => void;
  actionRight?:       React.ReactNode;
  notificationCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  variant = 'page', title, onBack, actionRight, notificationCount = 0,
}) => {
  const router     = useRouter();
  const handleBack = onBack ?? (() => router.back());

  const bgStyle: React.CSSProperties = variant === 'transparent'
    ? { background: 'transparent' }
    : {
        background:           'rgba(31,32,34,0.92)',
        backdropFilter:       'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        borderBottom:         '1px solid rgba(255,255,255,0.06)',
      };

  return (
    <header className="fixed top-0 left-0 right-0 z-sticky"
      style={{ ...bgStyle, paddingTop: 'env(safe-area-inset-top, 0px)' }}>
      <div className="flex items-center h-14 px-4 gap-3">
        {variant === 'home' ? (
          <>
            <Link href="/home" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--text-primary)' }}>
                <span style={{ color: 'var(--bg-base)', fontWeight: 700, fontSize: 12 }}>L</span>
              </div>
              <Text variant="title" color="primary" as="span">Linaz</Text>
            </Link>
            <Spacer flex />
            <Link href="/notifications"
              className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white/06"
              style={{ color: 'var(--text-muted)' }}
              aria-label={`Notifications${notificationCount > 0 ? `, ${notificationCount} unread` : ''}`}>
              <IconBell size={20} stroke={1.75} />
              {notificationCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                  style={{ background: 'var(--loss)' }} aria-hidden />
              )}
            </Link>
            <Link href="/settings"
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
              aria-label="Profile and settings">
              <Text variant="smallSemi" color="primary" as="span">L</Text>
            </Link>
          </>
        ) : (
          <>
            <button onClick={handleBack}
              className="w-10 h-10 flex items-center justify-center rounded-xl -ml-2 hover:bg-white/06"
              style={{ color: 'var(--text-muted)' }} aria-label="Go back">
              <IconChevronLeft size={24} stroke={1.75} />
            </button>
            {title && (
              <Text variant="title" color="primary" truncate className="flex-1 text-center">
                {title}
              </Text>
            )}
            <div className="w-10 flex-shrink-0 flex items-center justify-end">{actionRight}</div>
          </>
        )}
      </div>
    </header>
  );
};
export default Header;
