"use client";

import { useEffect, useRef } from "react";
import {
  createChart,
  CandlestickSeries,
  HistogramSeries,
  LineSeries,
  createSeriesMarkers,
  type IChartApi,
  type ISeriesApi,
  ColorType,
  CrosshairMode,
  type CandlestickData,
  type LineData,
  type Time,
  type ISeriesMarkersPluginApi,
} from "lightweight-charts";
import { useChartStore } from "@/store/chartStore";
import { useWebSocket } from "@/hooks/useWebSocket";
import { useIndicators } from "@/hooks/useIndicator";
import { useCandleLoader } from "@/hooks/useCandleLoader";
import { usePriceDisplay } from "@/hooks/usePriceDisplay";
import { evaluateSignals } from "@/lib/indicators/signals";
import { Card } from "@/components/ui/card";
import { ChartToolbar } from "./ChartToolbar";
import { formatPrice, formatVolume } from "@/lib/math/precision";

export function CandlestickChart() {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<"Histogram"> | null>(null);
  const indicatorSeriesRefs = useRef<Map<string, ISeriesApi<"Line">>>(
    new Map(),
  );
  const markersPluginRef = useRef<ISeriesMarkersPluginApi<Time> | null>(null);

  const { symbol, timeframe, candles, isLoading } = useChartStore();

  const { loadOlderCandles } = useCandleLoader({ symbol, timeframe });
  const { lastCandle, priceChange, priceChangePercent } =
    usePriceDisplay(candles);
  const indicatorSeries = useIndicators();

  useWebSocket();

  // Clear indicator series on symbol/timeframe change
  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    for (const series of indicatorSeriesRefs.current.values()) {
      try {
        chart.removeSeries(series);
      } catch {
        /* ignore */
      }
    }
    indicatorSeriesRefs.current.clear();
  }, [symbol, timeframe]);

  // Create chart instance (once)
  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: "#9ca3af",
        fontSize: 12,
      },
      grid: {
        vertLines: { color: "rgba(255, 255, 255, 0.04)" },
        horzLines: { color: "rgba(255, 255, 255, 0.04)" },
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: {
          color: "rgba(255, 255, 255, 0.2)",
          labelBackgroundColor: "#374151",
        },
        horzLine: {
          color: "rgba(255, 255, 255, 0.2)",
          labelBackgroundColor: "#374151",
        },
      },
      rightPriceScale: {
        borderColor: "rgba(255, 255, 255, 0.1)",
        scaleMargins: { top: 0.1, bottom: 0.25 },
      },
      timeScale: {
        borderColor: "rgba(255, 255, 255, 0.1)",
        timeVisible: true,
        secondsVisible: false,
      },
      handleScroll: { vertTouchDrag: false },
    });

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#22c55e",
      downColor: "#ef4444",
      borderDownColor: "#ef4444",
      borderUpColor: "#22c55e",
      wickDownColor: "#ef4444",
      wickUpColor: "#22c55e",
    });

    const volumeSeries = chart.addSeries(HistogramSeries, {
      color: "#6366f1",
      priceFormat: { type: "volume" },
      priceScaleId: "volume",
    });

    chart.priceScale("volume").applyOptions({
      scaleMargins: { top: 0.8, bottom: 0 },
    });

    chartRef.current = chart;
    candleSeriesRef.current = candleSeries;
    volumeSeriesRef.current = volumeSeries;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        chart.applyOptions({ width, height });
      }
    });
    resizeObserver.observe(chartContainerRef.current);

    chart.timeScale().subscribeVisibleLogicalRangeChange((logicalRange) => {
      if (logicalRange && logicalRange.from < 10) {
        loadOlderCandles();
      }
    });

    const indicatorRefs = indicatorSeriesRefs.current;

    return () => {
      resizeObserver.disconnect();
      chart.remove();
      chartRef.current = null;
      candleSeriesRef.current = null;
      volumeSeriesRef.current = null;
      markersPluginRef.current = null; // must clear — disposed series, setMarkers() throws "Object is disposed"
      indicatorRefs.clear();
    };
  }, [loadOlderCandles]);

  // Sync candle + volume data
  useEffect(() => {
    if (
      !candleSeriesRef.current ||
      !volumeSeriesRef.current ||
      candles.length === 0
    )
      return;

    const candleData: CandlestickData[] = candles.map((c) => ({
      time: c.time as Time,
      open: c.open,
      high: c.high,
      low: c.low,
      close: c.close,
    }));

    const volumeData = candles.map((c) => ({
      time: c.time as Time,
      value: c.volume,
      color:
        c.close >= c.open ? "rgba(34, 197, 94, 0.3)" : "rgba(239, 68, 68, 0.3)",
    }));

    candleSeriesRef.current.setData(candleData);
    volumeSeriesRef.current.setData(volumeData);

    // Signal markers
    const signals = evaluateSignals(candles);
    const markers = signals.map((s) => ({
      time: s.time as Time,
      position:
        s.action === "buy" ? ("belowBar" as const) : ("aboveBar" as const),
      color: s.action === "buy" ? "#22c55e" : "#ef4444",
      shape: s.action === "buy" ? ("arrowUp" as const) : ("arrowDown" as const),
      text: `${s.action.toUpperCase()} (${s.indicator})`,
    }));

    if (!markersPluginRef.current && candleSeriesRef.current) {
      markersPluginRef.current = createSeriesMarkers(candleSeriesRef.current);
    }
    markersPluginRef.current?.setMarkers(markers);
  }, [candles]);

  // Sync indicator overlays
  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;

    // Remove stale series
    for (const [id, series] of indicatorSeriesRefs.current) {
      if (!indicatorSeries.find((s) => s.id === id)) {
        chart.removeSeries(series);
        indicatorSeriesRefs.current.delete(id);
      }
    }

    let nextPaneIndex = 1;
    const paneGroupMap = new Map<string, number>();

    for (const indicator of indicatorSeries) {
      if (indicator.data.length === 0) continue;

      let series = indicatorSeriesRefs.current.get(indicator.id);

      if (!series) {
        let paneIdx = 0;
        if (indicator.pane === "separate") {
          const groupId = indicator.id.split("-")[0];
          if (paneGroupMap.has(groupId)) {
            paneIdx = paneGroupMap.get(groupId)!;
          } else {
            paneIdx = nextPaneIndex++;
            paneGroupMap.set(groupId, paneIdx);
          }
        }

        series = chart.addSeries(
          LineSeries,
          {
            color:
              typeof indicator.color === "string" ? indicator.color : "#ffffff",
            lineWidth: (indicator.lineWidth ?? 1) as 1 | 2 | 3 | 4,
            priceLineVisible: false,
            lastValueVisible: true,
            crosshairMarkerVisible: false,
          },
          paneIdx,
        );
        indicatorSeriesRefs.current.set(indicator.id, series);
      }

      const lineData: LineData[] = indicator.data.map((d) => ({
        time: d.time as Time,
        value: d.value,
      }));
      series.setData(lineData);
    }
  }, [indicatorSeries]);

  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border">
        <div className="flex items-center gap-4">
          <div>
            <span className="font-bold text-lg">{symbol}</span>
            {lastCandle && (
              <div className="flex items-center gap-2 text-sm">
                <span className="font-mono font-medium">
                  {formatPrice(lastCandle.close)}
                </span>
                <span
                  className={`font-mono ${priceChange >= 0 ? "text-emerald-500" : "text-red-500"}`}
                >
                  {priceChange >= 0 ? "+" : ""}
                  {priceChange.toFixed(2)} ({priceChangePercent >= 0 ? "+" : ""}
                  {priceChangePercent.toFixed(2)}%)
                </span>
              </div>
            )}
          </div>
          {lastCandle && (
            <div className="hidden md:flex items-center gap-4 text-xs text-muted-foreground">
              <span>O: {formatPrice(lastCandle.open)}</span>
              <span>H: {formatPrice(lastCandle.high)}</span>
              <span>L: {formatPrice(lastCandle.low)}</span>
              <span>V: {formatVolume(lastCandle.volume)}</span>
            </div>
          )}
        </div>
        <ChartToolbar />
      </div>

      <div className="flex-1 relative">
        {isLoading && candles.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-card/80">
            <div className="flex items-center gap-2 text-muted-foreground">
              <div className="animate-spin h-5 w-5 border-2 border-muted-foreground border-t-transparent rounded-full" />
              <span>Loading chart data...</span>
            </div>
          </div>
        )}
        <div ref={chartContainerRef} className="w-full h-full" />
      </div>
    </Card>
  );
}
