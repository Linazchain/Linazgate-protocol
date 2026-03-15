'use client';
import React from 'react';
import { Header }      from './Header';
import { PageWrapper } from './PageWrapper';
import { BottomNav }   from './BottomNav';
import { useUserStore } from '@/store';

export interface AppShellProps {
  children:      React.ReactNode;
  headerVariant?: 'home' | 'page' | 'transparent';
  headerTitle?:  string;
  hideHeader?:   boolean;
  hideNav?:      boolean;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  headerVariant = 'home',
  headerTitle,
  hideHeader = false,
  hideNav    = false,
}) => {
  const { unreadCount } = useUserStore();

  return (
    <>
      {!hideHeader && (
        <Header
          variant={headerVariant}
          title={headerTitle}
          notificationCount={unreadCount}
        />
      )}
      <PageWrapper hasHeader={!hideHeader} hasNav={!hideNav}>
        {children}
      </PageWrapper>
      {!hideNav && <BottomNav />}
    </>
  );
};
export default AppShell;
