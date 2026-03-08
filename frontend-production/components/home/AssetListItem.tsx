interface Props { symbol: string; name: string; icon: string; price: number; change24h: number; }

export function AssetListItem({ symbol, name, icon, price, change24h }: Props) {
  const isPositive = change24h >= 0;
  return (
    <button className="w-full flex items-center justify-between p-3 border-b border-sage-500/5 hover:bg-sage-500/5 active:bg-sage-500/10 transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-sage-500/10 flex items-center justify-center text-lg">{icon}</div>
        <div className="flex flex-col items-start">
          <span className="text-sm font-semibold text-charcoal-50">{symbol}</span>
          <span className="text-xs text-midnight-400">{name}</span>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <span className="text-sm font-semibold text-charcoal-50">${price.toFixed(2)}</span>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-md ${isPositive ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'}`}>{isPositive ? '+' : ''}{change24h.toFixed(2)}%</span>
      </div>
    </button>
  );
}
