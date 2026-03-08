'use client';
import React, { useState } from 'react';
import { Copy, ExternalLink, Check } from 'lucide-react';
import { Badge } from '@/components/shared/Badge';

interface AssetInfoProps {
  description: string;
  assetType: string;
  contractAddress?: string;
  website?: string;
  whitepaper?: string;
  tags?: string[];
}

export const AssetInfo: React.FC<AssetInfoProps> = ({
  description, assetType, contractAddress, website, whitepaper, tags = [],
}) => {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const copyAddress = () => {
    if (!contractAddress) return;
    navigator.clipboard.writeText(contractAddress).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const truncate = (s: string) => `${s.slice(0, 8)}…${s.slice(-6)}`;

  return (
    <div className="px-4 space-y-4">
      {/* Asset type badge */}
      <div className="flex items-center gap-2 flex-wrap">
        <Badge variant="sage">{assetType}</Badge>
        {tags.map(tag => <Badge key={tag} variant="default">{tag}</Badge>)}
      </div>

      {/* Description */}
      <div>
        <p className={`text-sm text-charcoal-400 leading-relaxed ${!expanded ? 'line-clamp-3' : ''}`}>
          {description}
        </p>
        {description.length > 140 && (
          <button onClick={() => setExpanded(e => !e)} className="text-xs text-azure-400 mt-1 hover:text-azure-300 transition-colors">
            {expanded ? 'Show less' : 'Read more'}
          </button>
        )}
      </div>

      {/* Contract address */}
      {contractAddress && (
        <div className="flex items-center justify-between bg-midnight-800/60 rounded-xl px-4 py-3 border border-midnight-700">
          <div>
            <p className="text-xs text-charcoal-500 mb-0.5 uppercase tracking-wider">Contract</p>
            <p className="text-sm font-mono text-charcoal-300">{truncate(contractAddress)}</p>
          </div>
          <button onClick={copyAddress} className="w-8 h-8 flex items-center justify-center rounded-lg bg-midnight-700 text-charcoal-400 hover:text-charcoal-100 transition-all active:scale-95">
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      )}

      {/* Links */}
      <div className="flex gap-2">
        {website && (
          <a href={website} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-midnight-800 border border-midnight-700 text-xs text-azure-400 hover:text-azure-300 transition-colors">
            <ExternalLink className="w-3 h-3" /> Website
          </a>
        )}
        {whitepaper && (
          <a href={whitepaper} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-midnight-800 border border-midnight-700 text-xs text-azure-400 hover:text-azure-300 transition-colors">
            <ExternalLink className="w-3 h-3" /> Whitepaper
          </a>
        )}
      </div>
    </div>
  );
};

export default AssetInfo;
