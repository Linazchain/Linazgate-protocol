'use client';
import React from 'react';
import {
  IconCreditCard, IconBrandApple, IconBrandGoogle,
  IconBuildingBank, IconTransfer, IconDeviceMobile,
} from '@tabler/icons-react';
import { Text } from '@/components/primitives';
import type { PaymentMethod } from '@/types/ramp';

const METHOD_META: Partial<Record<PaymentMethod, { label: string; icon: React.ReactNode }>> = {
  card:          { label:'Card',          icon:<IconCreditCard    size={18} stroke={1.75}/> },
  apple_pay:     { label:'Apple Pay',     icon:<IconBrandApple    size={18} stroke={1.75}/> },
  google_pay:    { label:'Google Pay',    icon:<IconBrandGoogle   size={18} stroke={1.75}/> },
  sepa:          { label:'SEPA',          icon:<IconBuildingBank  size={18} stroke={1.75}/> },
  open_banking:  { label:'Open Banking',  icon:<IconBuildingBank  size={18} stroke={1.75}/> },
  upi:           { label:'UPI',           icon:<IconDeviceMobile  size={18} stroke={1.75}/> },
  mobile_money:  { label:'Mobile Money',  icon:<IconDeviceMobile  size={18} stroke={1.75}/> },
  wire:          { label:'Wire Transfer', icon:<IconTransfer      size={18} stroke={1.75}/> },
  binance_pay:   { label:'Binance Pay',   icon:<IconCreditCard    size={18} stroke={1.75}/> },
};

interface PaymentMethodSelectorProps {
  methods:   PaymentMethod[];
  selected:  PaymentMethod | null;
  onSelect:  (m: PaymentMethod) => void;
}

export const PaymentMethodSelector: React.FC<PaymentMethodSelectorProps> = ({
  methods, selected, onSelect,
}) => (
  <div className="flex flex-col gap-2">
    {methods.map(m => {
      const meta = METHOD_META[m];
      const on   = selected === m;
      return (
        <button key={m} onClick={() => onSelect(m)}
          className="flex items-center gap-3 px-4 py-3 rounded-xl transition-all active:scale-[0.98]"
          style={{
            background: on ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.04)',
            border:     `1px solid ${on ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)'}`,
          }}>
          <span style={{ color: on ? 'var(--text-primary)' : 'var(--text-muted)' }}>
            {meta?.icon}
          </span>
          <Text variant="smallMedium" color={on ? 'primary' : 'secondary'} className="flex-1">
            {meta?.label}
          </Text>
          {on && (
            <span className="w-2 h-2 rounded-full" style={{ background:'var(--text-primary)' }} />
          )}
        </button>
      );
    })}
  </div>
);
export default PaymentMethodSelector;
