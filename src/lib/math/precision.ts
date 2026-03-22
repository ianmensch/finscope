import Decimal from 'decimal.js';

Decimal.set({ precision: 20, rounding: Decimal.ROUND_HALF_UP });

export function add(a: number | string, b: number | string): number {
  return new Decimal(a).plus(new Decimal(b)).toNumber();
}

export function sub(a: number | string, b: number | string): number {
  return new Decimal(a).minus(new Decimal(b)).toNumber();
}

export function mul(a: number | string, b: number | string): number {
  return new Decimal(a).times(new Decimal(b)).toNumber();
}

export function div(a: number | string, b: number | string): number {
  if (new Decimal(b).isZero()) return 0;
  return new Decimal(a).dividedBy(new Decimal(b)).toNumber();
}

export function abs(a: number | string): number {
  return new Decimal(a).abs().toNumber();
}

export function max(...values: (number | string)[]): number {
  return Decimal.max(...values.map((v) => new Decimal(v))).toNumber();
}

export function min(...values: (number | string)[]): number {
  return Decimal.min(...values.map((v) => new Decimal(v))).toNumber();
}

export function sqrt(a: number | string): number {
  return new Decimal(a).sqrt().toNumber();
}

export function pow(base: number | string, exp: number | string): number {
  return new Decimal(base).pow(new Decimal(exp)).toNumber();
}

export function mean(values: number[]): number {
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, v) => new Decimal(acc).plus(new Decimal(v)), new Decimal(0));
  return sum.dividedBy(values.length).toNumber();
}

export function stddev(values: number[]): number {
  if (values.length <= 1) return 0;
  const avg = mean(values);
  const variance = values.reduce((acc, v) => {
    const diff = new Decimal(v).minus(avg);
    return new Decimal(acc).plus(diff.pow(2));
  }, new Decimal(0));
  return variance.dividedBy(values.length).sqrt().toNumber();
}

export function formatPrice(price: number, decimals: number = 2): string {
  if (price >= 1) return new Decimal(price).toFixed(decimals);
  if (price >= 0.01) return new Decimal(price).toFixed(4);
  if (price >= 0.0001) return new Decimal(price).toFixed(6);
  return new Decimal(price).toFixed(8);
}

export function formatVolume(volume: number): string {
  if (volume >= 1_000_000_000) return `${div(volume, 1_000_000_000).toFixed(2)}B`;
  if (volume >= 1_000_000) return `${div(volume, 1_000_000).toFixed(2)}M`;
  if (volume >= 1_000) return `${div(volume, 1_000).toFixed(2)}K`;
  return volume.toFixed(2);
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${new Decimal(value).toFixed(2)}%`;
}
