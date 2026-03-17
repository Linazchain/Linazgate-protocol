'use client';
import React from 'react';

export interface PageWrapperProps {
  children: React.ReactNode; hasHeader?: boolean; hasNav?: boolean;
  scrollable?: boolean; className?: string; style?: React.CSSProperties;
}

export const PageWrapper: React.FC<PageWrapperProps> = ({
  children, hasHeader=true, hasNav=true, scrollable=true, className='', style,
}) => (
  <main
    className={['min-h-dvh w-full animate-fade-up', scrollable?'overflow-y-auto':'overflow-hidden', className].filter(Boolean).join(' ')}
    style={{
      backgroundColor: 'transparent',
      paddingTop:    hasHeader ? 'calc(56px + env(safe-area-inset-top, 0px))'  : 'env(safe-area-inset-top, 0px)',
      paddingBottom: hasNav    ? 'calc(64px + env(safe-area-inset-bottom, 0px) + 16px)' : 'env(safe-area-inset-bottom, 0px)',
      animationDuration: '200ms',
      ...style,
    }}
  >
    {children}
  </main>
);
export default PageWrapper;
