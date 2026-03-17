'use client';
import React, { useState, useEffect } from 'react';
import { IconWifi, IconWifiOff } from '@tabler/icons-react';

type ConnectionStatus = 'online' | 'offline' | 'slow';

export function NetworkStatus() {
  const [status,  setStatus]  = useState<ConnectionStatus>('online');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      if (!navigator.onLine) { setStatus('offline'); setVisible(true); return; }
      const conn = (navigator as any).connection;
      if (conn) {
        const slow = conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g' || conn.downlink < 1;
        if (slow) { setStatus('slow'); setVisible(true); return; }
      }
      setStatus('online');
      setVisible(false);
    };
    update();
    window.addEventListener('online',  update);
    window.addEventListener('offline', update);
    (navigator as any).connection?.addEventListener('change', update);
    return () => {
      window.removeEventListener('online',  update);
      window.removeEventListener('offline', update);
      (navigator as any).connection?.removeEventListener('change', update);
    };
  }, []);

  if (!visible) return null;
  const offline = status === 'offline';
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
      background:  offline ? 'rgba(248,113,113,0.15)' : 'rgba(245,158,11,0.12)',
      borderBottom: `1px solid ${offline ? 'rgba(248,113,113,0.30)' : 'rgba(245,158,11,0.25)'}`,
      color:       offline ? 'var(--loss)' : 'var(--warning)',
      fontSize: 12, fontWeight: 600, textAlign: 'center',
      padding: 'calc(6px + env(safe-area-inset-top, 0px)) 16px 6px',
    }}>
      <span style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:6 }}>
        {offline
          ? <><IconWifiOff size={12} stroke={2}/> No connection — showing cached data</>
          : <><IconWifi    size={12} stroke={2}/> Slow connection — loading may take longer</>
        }
      </span>
    </div>
  );
}
export default NetworkStatus;
