'use client';

import { useChartStore } from '@/store/chartStore';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import type { Timeframe, IndicatorType } from '@/types/chart';
import { cn } from '@/lib/utils';

const TIMEFRAMES: { value: Timeframe; label: string }[] = [
  { value: '1m', label: '1m' },
  { value: '5m', label: '5m' },
  { value: '15m', label: '15m' },
  { value: '1h', label: '1H' },
  { value: '4h', label: '4H' },
  { value: '1d', label: '1D' },
];

const INDICATORS: { type: IndicatorType; label: string; tooltip: string }[] = [
  { type: 'sma', label: 'SMA', tooltip: 'Simple Moving Average (20)' },
  { type: 'ema', label: 'EMA', tooltip: 'Exponential Moving Average (12)' },
  { type: 'rsi', label: 'RSI', tooltip: 'Relative Strength Index (14)' },
  { type: 'macd', label: 'MACD', tooltip: 'MACD (12, 26, 9)' },
  { type: 'bollinger', label: 'BB', tooltip: 'Bollinger Bands (20, 2)' },
];

export function ChartToolbar() {
  const { timeframe, setTimeframe, indicators, toggleIndicator } = useChartStore();

  return (
    <div className="flex items-center gap-2">
      {/* Timeframe selector */}
      <div className="flex items-center border border-border rounded-md overflow-hidden">
        {TIMEFRAMES.map((tf) => (
          <button
            key={tf.value}
            className={cn(
              'px-2.5 py-1 text-xs font-medium transition-colors',
              timeframe === tf.value
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-accent'
            )}
            onClick={() => setTimeframe(tf.value)}
          >
            {tf.label}
          </button>
        ))}
      </div>

      {/* Indicator toggles */}
      <div className="flex items-center gap-1">
        {INDICATORS.map((ind) => {
          const config = indicators.find((i) => i.type === ind.type);
          const isActive = config?.visible ?? false;

          return (
            <Tooltip key={ind.type}>
              <TooltipTrigger
                className={cn(
                  'px-2 py-1 text-xs font-medium rounded transition-colors cursor-pointer',
                  isActive
                    ? 'bg-primary/20 text-primary border border-primary/30'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent border border-transparent'
                )}
                onClick={() => toggleIndicator(ind.type)}
              >
                {ind.label}
              </TooltipTrigger>
              <TooltipContent>
                <p>{ind.tooltip}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
}
