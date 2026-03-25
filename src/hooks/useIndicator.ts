"use client";

import { useMemo } from "react";
import { useChartStore } from "@/store/chartStore";
import {
  calculateSMA,
  calculateEMA,
  calculateRSI,
  calculateMACD,
  calculateBollinger,
} from "@/lib/indicators";
import type { OHLCV, IndicatorConfig } from "@/types/chart";
import type { IndicatorSeries } from "@/types/indicator";

/**
 * Pure function — no React deps, fully unit-testable.
 * Converts raw candles + indicator configs into renderable series data.
 */
export function buildIndicatorSeries(
  candles: OHLCV[],
  indicators: IndicatorConfig[],
): IndicatorSeries[] {
  const series: IndicatorSeries[] = [];

  for (const config of indicators) {
    if (!config.visible) continue;

    switch (config.type) {
      case "sma": {
        const data = calculateSMA(candles, config.params.period ?? 20);
        series.push({
          id: `sma-${config.params.period}`,
          label: `SMA(${config.params.period})`,
          data: data.map((d) => ({ time: d.time, value: d.value })),
          color: config.color ?? "#2196F3",
          pane: "main",
          lineWidth: 1,
        });
        break;
      }

      case "ema": {
        const data = calculateEMA(candles, config.params.period ?? 12);
        series.push({
          id: `ema-${config.params.period}`,
          label: `EMA(${config.params.period})`,
          data: data.map((d) => ({ time: d.time, value: d.value })),
          color: config.color ?? "#FF9800",
          pane: "main",
          lineWidth: 1,
        });
        break;
      }

      case "rsi": {
        const data = calculateRSI(candles, config.params.period ?? 14);
        series.push({
          id: "rsi",
          label: `RSI(${config.params.period})`,
          data: data.map((d) => ({ time: d.time, value: d.value })),
          color: config.color ?? "#9C27B0",
          pane: "separate",
          lineWidth: 1,
        });
        break;
      }

      case "macd": {
        const data = calculateMACD(
          candles,
          config.params.fastPeriod ?? 12,
          config.params.slowPeriod ?? 26,
          config.params.signalPeriod ?? 9,
        );
        series.push(
          {
            id: "macd-line",
            label: "MACD",
            data: data.map((d) => ({ time: d.time, value: d.macd })),
            color: "#4CAF50",
            pane: "separate",
            lineWidth: 1,
          },
          {
            id: "macd-signal",
            label: "Signal",
            data: data.map((d) => ({ time: d.time, value: d.signal })),
            color: "#FF5722",
            pane: "separate",
            lineWidth: 1,
          },
          {
            id: "macd-histogram",
            label: "Histogram",
            data: data.map((d) => ({ time: d.time, value: d.histogram })),
            color: "#6366f1",
            pane: "separate",
          },
        );
        break;
      }

      case "bollinger": {
        const data = calculateBollinger(
          candles,
          config.params.period ?? 20,
          config.params.stdDev ?? 2,
        );
        series.push(
          {
            id: "bb-upper",
            label: "BB Upper",
            data: data.map((d) => ({ time: d.time, value: d.upper })),
            color: config.color ?? "#00BCD4",
            pane: "main",
            lineWidth: 1,
          },
          {
            id: "bb-middle",
            label: "BB Middle",
            data: data.map((d) => ({ time: d.time, value: d.middle })),
            color: config.color ?? "#00BCD4",
            pane: "main",
            lineWidth: 1,
          },
          {
            id: "bb-lower",
            label: "BB Lower",
            data: data.map((d) => ({ time: d.time, value: d.lower })),
            color: config.color ?? "#00BCD4",
            pane: "main",
            lineWidth: 1,
          },
        );
        break;
      }
    }
  }

  return series;
}

/**
 * Hook — thin store wrapper around buildIndicatorSeries.
 * Components use this; tests use buildIndicatorSeries directly.
 */
export function useIndicators(): IndicatorSeries[] {
  const { candles, indicators } = useChartStore();
  return useMemo(
    () => buildIndicatorSeries(candles, indicators),
    [candles, indicators],
  );
}
