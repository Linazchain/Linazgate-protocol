'use client';
/**
 * React error boundary — catches render errors across all screens.
 * Shows a recovery UI instead of a blank page.
 */
import React from 'react';
import { IconAlertTriangle, IconRefresh } from '@tabler/icons-react';

interface Props   { children: React.ReactNode; fallback?: React.ReactNode; }
interface State   { hasError: boolean; error: Error | null; }

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[ErrorBoundary]', error, info);
    // Phase 8: send to Sentry / error tracking
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
            style={{ background:'rgba(248,113,113,0.10)', border:'1px solid rgba(248,113,113,0.20)', color:'var(--loss)' }}>
            <IconAlertTriangle size={28} stroke={1.75}/>
          </div>
          <p className="text-base font-semibold mb-2" style={{ color:'var(--text-primary)' }}>
            Something went wrong
          </p>
          <p className="text-sm mb-6" style={{ color:'var(--text-muted)', maxWidth:260 }}>
            {this.state.error?.message ?? 'An unexpected error occurred'}
          </p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium"
            style={{ background:'rgba(255,255,255,0.08)', color:'var(--text-primary)', border:'1px solid rgba(255,255,255,0.12)' }}
          >
            <IconRefresh size={16} stroke={1.75}/> Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
