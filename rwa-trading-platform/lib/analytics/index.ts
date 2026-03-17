type EventName = 'page_view'|'trade_initiated'|'trade_confirmed'|'asset_viewed'|'search_performed'|'deposit_started'|'withdraw_started'|'kyc_started'|'kyc_completed'|'wallet_connected'|'error_occurred';
interface Props { [key: string]: string | number | boolean | undefined; }

class Analytics {
  private enabled: boolean;
  constructor() {
    this.enabled = typeof window !== 'undefined' && process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === 'true';
  }
  track(event: EventName, props?: Props): void {
    if (!this.enabled) { if (process.env.NODE_ENV === 'development') console.log('[Analytics]', event, props); return; }
  }
  page(path: string): void { this.track('page_view', { path }); }
  error(message: string, context?: string): void { this.track('error_occurred', { message: message.slice(0, 100), context }); }
}

export const analytics = new Analytics();
export default analytics;
