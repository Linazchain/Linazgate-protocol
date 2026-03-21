'use client';
/**
 * Promo / Asset Listing Detail Screen
 * Full details for a featured RWA listing.
 * Data from mock — Phase 8: from backend API.
 */
import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  IconShieldCheck, IconCircleCheck, IconAlertTriangle,
  IconFileText, IconExternalLink, IconArrowBarToDown,
} from '@tabler/icons-react';
import { Text, Spacer, Divider } from '@/components/primitives';
import { useToast } from '@/components/ui/Toast';
import { MOCK_PROMOS } from '@/lib/mock-data/promos';

const fmtCurrency = (n: number) =>
  n >= 1e9 ? `$${(n/1e9).toFixed(1)}B` : n >= 1e6 ? `$${(n/1e6).toFixed(1)}M` : `$${(n/1e3).toFixed(0)}K`;

export default function PromoPage() {
  const { id }    = useParams<{ id: string }>();
  const router    = useRouter();
  const { toast } = useToast();
  const [tab, setTab] = useState<'overview'|'risks'|'docs'>('overview');

  const promo = MOCK_PROMOS.find(p => p.id === id);

  if (!promo) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center">
        <Text variant="title" color="primary">Listing not found</Text>
        <Spacer size="3" />
        <Text variant="small" color="tertiary">This listing may have expired or been removed.</Text>
        <Spacer size="5" />
        <button onClick={() => router.back()}
          className="px-5 py-2.5 rounded-xl text-sm font-medium"
          style={{ background:'rgba(255,255,255,0.08)', color:'var(--text-primary)', border:'1px solid rgba(255,255,255,0.12)' }}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="pb-8">
      {/* Hero */}
      <div className="px-4 pt-5 pb-6"
        style={{ background:'rgba(255,255,255,0.03)', borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-start gap-3 mb-4">
          <span className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm flex-shrink-0"
            style={{ background:`${promo.assetColor}22`, border:`1px solid ${promo.assetColor}33`, color:promo.assetColor }}>
            {promo.assetSymbol.slice(0,2)}
          </span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Text variant="title" color="primary">{promo.title}</Text>
              <span className="px-2 py-0.5 rounded-md text-xs font-semibold"
                style={{ background:`${promo.tagColor}18`, color:promo.tagColor, border:`1px solid ${promo.tagColor}30` }}>
                {promo.tag}
              </span>
            </div>
            <Text variant="caption" color="tertiary">{promo.category} · {promo.custodian}</Text>
          </div>
          {promo.chainVerified && (
            <IconShieldCheck size={20} stroke={1.75} style={{ color:'var(--profit)', flexShrink:0 }}/>
          )}
        </div>

        {/* Key stats */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label:'APR',         value: promo.apr > 0 ? `${promo.apr}%` : 'Store of value' },
            { label:'Total Value Locked', value: fmtCurrency(promo.tvl) },
            { label:'Min. Invest',  value: `$${promo.minInvest} USDT` },
            { label:'Max. Invest',  value: fmtCurrency(promo.maxInvest) },
          ].map(s => (
            <div key={s.label} className="p-3 rounded-xl"
              style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)' }}>
              <Text variant="micro" color="tertiary">{s.label}</Text>
              <Text variant="smallSemi" color="primary" numeric>{s.value}</Text>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex px-4 pt-4 gap-2 mb-4">
        {(['overview','risks','docs'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className="px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition-all"
            style={{
              background: tab===t ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)',
              color:      tab===t ? 'var(--text-primary)'    : 'var(--text-muted)',
              border:     `1px solid ${tab===t ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.06)'}`,
            }}
            aria-selected={tab===t}
            aria-label={`${t} tab`}>
            {t}
          </button>
        ))}
      </div>

      <div className="px-4">
        {tab === 'overview' && (
          <div className="flex flex-col gap-5">
            <div>
              <Text variant="smallSemi" color="primary">About</Text>
              <Spacer size="2" />
              <Text variant="small" color="secondary">{promo.description}</Text>
            </div>
            <div>
              <Text variant="smallSemi" color="primary">Highlights</Text>
              <Spacer size="2" />
              {promo.highlights.map(h => (
                <div key={h} className="flex items-start gap-2 mb-2">
                  <IconCircleCheck size={15} stroke={2} style={{ color:'var(--profit)', flexShrink:0, marginTop:1 }}/>
                  <Text variant="small" color="secondary">{h}</Text>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'risks' && (
          <div>
            <Text variant="smallSemi" color="primary">Risk Factors</Text>
            <Spacer size="3" />
            {promo.risks.map(r => (
              <div key={r} className="flex items-start gap-2 mb-3">
                <IconAlertTriangle size={15} stroke={1.75} style={{ color:'var(--warning)', flexShrink:0, marginTop:1 }}/>
                <Text variant="small" color="secondary">{r}</Text>
              </div>
            ))}
          </div>
        )}

        {tab === 'docs' && (
          <div className="flex flex-col gap-2">
            {promo.documents.map(d => (
              <a key={d.label} href={d.url} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-3.5 rounded-xl transition-all active:scale-[0.98]"
                style={{ background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)' }}
                aria-label={`Open ${d.label}`}>
                <div className="flex items-center gap-3">
                  <IconFileText size={18} stroke={1.75} style={{ color:'var(--info)' }}/>
                  <Text variant="smallMedium" color="primary">{d.label}</Text>
                </div>
                <IconExternalLink size={14} stroke={1.75} style={{ color:'var(--text-muted)' }}/>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="px-4 mt-8">
        <button
          onClick={() => router.push('/wallet/deposit')}
          className="w-full h-13 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          style={{
            background: 'rgba(52,211,153,0.18)',
            color:      'var(--profit)',
            border:     '1px solid rgba(52,211,153,0.35)',
            height:     52,
          }}
          aria-label={`Invest in ${promo.title}`}>
          <IconArrowBarToDown size={18} stroke={1.75}/>
          Invest Now — Min. ${promo.minInvest} USDT
        </button>
        <Spacer size="3" />
        <Text variant="micro" color="tertiary" align="center">
          This is not financial advice. Investing in RWAs carries risks.
        </Text>
      </div>
    </div>
  );
}
