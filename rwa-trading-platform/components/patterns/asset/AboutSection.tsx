'use client';
import React, { useState } from 'react';
import { IconChevronDown } from '@tabler/icons-react';
import { Text, Spacer } from '@/components/primitives';
import type { Asset } from '@/types/asset';

const DESCRIPTIONS: Record<string, string> = {
  bitcoin:    'Bitcoin is the first and largest cryptocurrency by market cap. It operates on a decentralized peer-to-peer network, secured by proof-of-work consensus. Often referred to as digital gold, it has a fixed supply of 21 million coins.',
  ethereum:   'Ethereum is a decentralized blockchain platform that enables smart contracts and decentralized applications. Its native currency Ether (ETH) powers the network and is used to pay transaction fees.',
  gold:       'Gold (XAU) is a tokenized representation of physical gold, backed 1:1 by allocated gold bars held in secure vaults. Each token represents one troy ounce of .9999 fine gold.',
  silver:     'Silver (XAG) is a tokenized representation of physical silver. It provides exposure to silver price movements with the liquidity and divisibility of a digital asset.',
  'dubai-re': 'Dubai Real Estate token provides fractional ownership in premium Dubai properties. Backed by a diversified portfolio of residential and commercial assets in prime Dubai locations.',
  'london-re':'London Real Estate token offers fractional exposure to prime London property. The underlying portfolio includes residential properties in Zone 1 and 2 locations.',
  tbill:      'US Treasury Bill token provides exposure to short-term US government debt instruments. These are considered among the safest investments globally, backed by the full faith and credit of the US government.',
  apple:      "Apple Inc. (AAPL) tokenized equity provides exposure to Apple stock price movements. Apple is the world's most valuable company by market capitalization, known for its iPhone, Mac, and services ecosystem.",
};

interface AboutSectionProps { asset: Asset; }

export const AboutSection: React.FC<AboutSectionProps> = ({ asset }) => {
  const [expanded, setExpanded] = useState(false);
  const text = asset.description ?? DESCRIPTIONS[asset.id] ?? `${asset.name} is a tokenized real-world asset available on Linaz.`;
  const isLong  = text.length > 180;
  const display = isLong && !expanded ? text.slice(0, 180) + '…' : text;

  return (
    <div className="px-4">
      <Text variant="title" color="primary" className="mb-3">About</Text>
      <Text variant="small" color="secondary">{display}</Text>
      {isLong && (
        <>
          <Spacer size="2" />
          <button
            onClick={() => setExpanded(e => !e)}
            className="flex items-center gap-1"
            style={{ color: 'var(--text-muted)' }}
          >
            <Text variant="caption" color="secondary">{expanded ? 'Show less' : 'Read more'}</Text>
            <IconChevronDown size={14} stroke={2}
              style={{ transition: 'transform 0.2s', transform: expanded ? 'rotate(180deg)' : 'none' }} />
          </button>
        </>
      )}
    </div>
  );
};
export default AboutSection;
