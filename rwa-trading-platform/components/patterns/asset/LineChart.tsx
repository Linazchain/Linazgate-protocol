'use client';
/**
 * TradingView Lightweight Chart v5
 * Area series — line + gradient fill.
 * Data: PricePoint[] from useChartData hook → never direct API calls.
 */
import React, { useEffect, useRef, memo } from 'react';
import {
  createChart,
  ColorType,
  CrosshairMode,
  LineStyle,
  AreaSeries,
  type IChartApi,
  type ISeriesApi,
  type Time,
} from 'lightweight-charts';
import type { PricePoint } from '@/lib/mock-data/charts';

export interface LineChartProps {
  data:     PricePoint[];
  positive: boolean;
  height?:  number;
  onScrub?: (price: number | null) => void;
}

const PROFIT = '#34d399';
const LOSS   = '#f87171';
const GRID   = 'rgba(255,255,255,0.04)';
const TEXT   = 'rgba(255,255,255,0.40)';

export const LineChart: React.FC<LineChartProps> = memo(({
  data, positive, height = 200, onScrub,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef     = useRef<IChartApi | null>(null);
  const seriesRef    = useRef<ISeriesApi<'Area'> | null>(null);

  const color = positive ? PROFIT : LOSS;

  // ── Create chart once ────────────────────────────────────────────────
  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, {
      width:  containerRef.current.clientWidth,
      height,
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor:   TEXT,
        fontFamily: '\'Inter\', sans-serif',
        fontSize:    11,
      },
      grid: {
        vertLines: { color: GRID, style: LineStyle.Dotted },
        horzLines: { color: GRID, style: LineStyle.Dotted },
      },
      crosshair: {
        mode: CrosshairMode.Magnet,
        vertLine: { color: 'rgba(255,255,255,0.20)', labelBackgroundColor: 'rgba(31,32,34,0.95)' },
        horzLine: { color: 'rgba(255,255,255,0.20)', labelBackgroundColor: 'rgba(31,32,34,0.95)' },
      },
      rightPriceScale: {
        borderVisible: false,
        scaleMargins:  { top: 0.1, bottom: 0.1 },
      },
      timeScale: {
        borderVisible: false,
        timeVisible:    true,
        secondsVisible: false,
        fixLeftEdge:    true,
        fixRightEdge:   true,
      },
      handleScroll: { mouseWheel: false, pressedMouseMove: false },
      handleScale:  { mouseWheel: false, pinch: false },
    });

    // v5 API: addSeries(SeriesType, options)
    const series = chart.addSeries(AreaSeries, {
      lineColor:   color,
      topColor:    `${color}30`,
      bottomColor: `${color}00`,
      lineWidth:   2,
      priceLineVisible:       false,
      lastValueVisible:       true,
      crosshairMarkerVisible: true,
      crosshairMarkerRadius:  5,
      crosshairMarkerBackgroundColor: color,
      crosshairMarkerBorderColor:     'rgba(31,32,34,1)',
    });

    chartRef.current  = chart;
    seriesRef.current = series;

    if (onScrub) {
      chart.subscribeCrosshairMove(param => {
        if (!param.point || !param.seriesData.size) { onScrub(null); return; }
        const d = param.seriesData.get(series);
        onScrub(d && 'value' in d ? (d.value as number) : null);
      });
    }

    const ro = new ResizeObserver(entries => {
      const w = entries[0]?.contentRect.width;
      if (w) chart.applyOptions({ width: w });
    });
    ro.observe(containerRef.current);

    return () => { ro.disconnect(); chart.remove(); chartRef.current = null; seriesRef.current = null; };
  }, [height]);

  // ── Update color when trend flips ────────────────────────────────────
  useEffect(() => {
    seriesRef.current?.applyOptions({
      lineColor:   color,
      topColor:    `${color}30`,
      bottomColor: `${color}00`,
      crosshairMarkerBackgroundColor: color,
    });
  }, [color]);

  // ── Feed data ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (!seriesRef.current || !data.length) return;
    const sorted = [...data]
      .sort((a, b) => a.t - b.t)
      .map(d => ({ time: Math.floor(d.t / 1000) as Time, value: d.price }));
    seriesRef.current.setData(sorted);
    chartRef.current?.timeScale().fitContent();
  }, [data]);

  return <div ref={containerRef} style={{ width: '100%', height }} aria-label="Price chart" />;
});

LineChart.displayName = 'LineChart';
export default LineChart;
