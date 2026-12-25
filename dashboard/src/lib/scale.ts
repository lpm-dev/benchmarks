export type Scale = {
  /** Where a value sits on the axis, from 0 to 1. */
  at: (value: number) => number;
  ticks: number[];
};

function niceStep(value: number) {
  const power = 10 ** Math.floor(Math.log10(value));
  const lead = value / power;
  return (lead <= 1 ? 1 : lead <= 2 ? 2 : lead <= 5 ? 5 : 10) * power;
}

export function scaleOf(input: number[], log: boolean): Scale {
  const values = input.filter(Number.isFinite);
  if (!values.length) return { at: () => 0, ticks: [] };
  const max = Math.max(...values, 1);
  return log ? logScale(Math.max(Math.min(...values), 0.5), max) : linearScale(max);
}

function linearScale(max: number): Scale {
  const step = niceStep(max / 5);
  const count = Math.ceil((max * 1.02) / step);
  return {
    at: (value) => value / (count * step),
    ticks: Array.from({ length: count + 1 }, (_, index) => index * step),
  };
}

function logScale(min: number, max: number): Scale {
  const pad = Math.max((Math.log10(max) - Math.log10(min)) * 0.07, 0.04);
  const low = Math.log10(min) - pad;
  const high = Math.log10(max) + pad;
  const at = (value: number) => (Math.log10(Math.max(value, 0.5)) - low) / (high - low);

  const leads = high - low < 1.3 ? [1, 1.5, 2, 3, 4, 5, 7] : [1, 2, 5];
  let ticks: number[] = [];
  for (let power = Math.floor(low); power <= Math.ceil(high); power++) {
    for (const lead of leads) {
      const value = lead * 10 ** power;
      if (at(value) >= 0 && at(value) <= 1) ticks.push(value);
    }
  }
  const [from, to] = [10 ** low, 10 ** high];
  for (let step = niceStep((to - from) / 4); ticks.length < 3; step /= 2) {
    ticks = [];
    for (let value = Math.ceil(from / step) * step; value <= to; value += step) ticks.push(value);
  }
  return { at, ticks };
}

/**
 * Moves labels apart so each is at least `gap` below the one before, keeping
 * them in order and, where they fit, above `bottom`.
 */
export function spreadLabels(positions: number[], gap: number, bottom: number): number[] {
  const order = positions.map((_, index) => index).sort((a, b) => positions[a]! - positions[b]!);
  const spread = [...positions];
  for (let i = 1; i < order.length; i++) {
    spread[order[i]!] = Math.max(spread[order[i]!]!, spread[order[i - 1]!]! + gap);
  }
  const last = order.at(-1);
  if (last !== undefined && spread[last]! > bottom) {
    spread[last] = bottom;
    for (let i = order.length - 2; i >= 0; i--) {
      spread[order[i]!] = Math.min(spread[order[i]!]!, spread[order[i + 1]!]! - gap);
    }
  }
  return spread;
}
