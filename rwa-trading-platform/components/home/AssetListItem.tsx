'use client';
interface AssetListItemProps {
  symbol: string;
  name: string;
  icon: string;
  price: number;
  fiatPrice: number;
  change24h: number;
  onClick?: () => void;
}

export default function AssetListItem({
  symbol,
  name,
  icon,
  price,
  fiatPrice,
  change24h,
  onClick,
}: AssetListItemProps) {
  const isPositive = change24h >= 0;

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between p-3 border-b border-sage-500/5 hover:bg-sage-500/5 active:bg-sage-500/10 transition-colors"
    >
      {/* Left Side */}
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div className="w-8 h-8 rounded-full bg-sage-500/10 flex items-center justify-center text-lg flex-shrink-0">
          {icon}
        </div>

        {/* Info */}
        <div className="flex flex-col items-start gap-0.5">
          <span className="text-sm font-semibold text-charcoal-50">
            {symbol}
          </span>
          <span className="text-xs font-normal text-midnight-400">
            {name}
          </span>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex flex-col items-end gap-0.5">
        <span className="text-sm font-semibold text-charcoal-50">
          {price.toFixed(2)}
        </span>
        <span className="text-xs font-normal text-midnight-400">
          ₹{fiatPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </span>
        <span
          className={`text-xs font-semibold px-2 py-0.5 rounded-md ${
            isPositive
              ? 'bg-emerald-500/15 text-emerald-400'
              : 'bg-red-500/15 text-red-400'
          }`}
        >
          {isPositive ? '+' : ''}{change24h.toFixed(2)}%
        </span>
      </div>
    </button>
  );
}
