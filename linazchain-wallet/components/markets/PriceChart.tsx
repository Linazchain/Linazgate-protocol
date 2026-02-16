"use client"
import React, { useEffect, useRef } from 'react';

interface TradingViewWidget {
  new (config: Record<string, unknown>): void;
}

interface WindowWithTradingView extends Window {
  TradingView?: {
    widget: TradingViewWidget;
  };
}

export default function PriceChart({ symbol }: { symbol: string }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;
    script.onload = () => {
      const win = window as WindowWithTradingView;
      if (typeof window !== 'undefined' && win.TradingView) {
        new win.TradingView.widget({
          "autosize": true,
          "symbol": `BINANCE:${symbol}USDT`,
          "interval": "D",
          "timezone": "Etc/UTC",
          "theme": "dark",
          "style": "1",
          "locale": "en",
          "enable_publishing": false,
          "hide_top_toolbar": false,
          "hide_legend": true,
          "save_image": false,
          "container_id": "tradingview_chart",
          "backgroundColor": "rgba(0, 0, 0, 1)",
          "gridColor": "rgba(255, 255, 255, 0.05)",
        });
      }
    };
    document.head.appendChild(script);
  }, [symbol]);

  return (
    <div className="h-[300px] w-full bg-black border-y border-white/5 overflow-hidden">
      <div id="tradingview_chart" ref={container} className="h-full w-full" />
    </div>
  );
}
