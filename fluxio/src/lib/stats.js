// General-purpose statistics helpers. All functions are pure.
// Values that are not finite numbers are ignored; for paired data (x, y) the whole pair is dropped.
// When there is not enough data for a meaningful result, functions return null instead of throwing.

function finite(values) {
  return Array.isArray(values) ? values.filter((value) => typeof value === "number" && Number.isFinite(value)) : [];
}

function finitePairs(xs, ys) {
  const pairs = [];
  if (!Array.isArray(xs) || !Array.isArray(ys)) return pairs;
  const length = Math.min(xs.length, ys.length);
  for (let index = 0; index < length; index += 1) {
    const x = xs[index];
    const y = ys[index];
    if (typeof x === "number" && Number.isFinite(x) && typeof y === "number" && Number.isFinite(y)) pairs.push([x, y]);
  }
  return pairs;
}

// ---------------------------------------------------------------------------
// Descriptive statistics
// ---------------------------------------------------------------------------

export function sum(values) {
  return finite(values).reduce((total, value) => total + value, 0);
}

export function mean(values) {
  const list = finite(values);
  return list.length === 0 ? null : sum(list) / list.length;
}

/** Sample variance (divides by n − 1). Needs at least two values. */
export function variance(values) {
  const list = finite(values);
  if (list.length < 2) return null;
  const average = mean(list);
  return list.reduce((total, value) => total + (value - average) ** 2, 0) / (list.length - 1);
}

/** Sample standard deviation (n − 1). */
export function standardDeviation(values) {
  const result = variance(values);
  return result === null ? null : Math.sqrt(result);
}

/** Quantile with linear interpolation between order statistics (q from 0 to 1). */
export function quantile(values, q) {
  const list = finite(values).sort((a, b) => a - b);
  if (list.length === 0 || !Number.isFinite(q) || q < 0 || q > 1) return null;

  const position = (list.length - 1) * q;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);
  return list[lower] + (list[upper] - list[lower]) * (position - lower);
}

export function median(values) {
  return quantile(values, 0.5);
}

export function interquartileRange(values) {
  const q1 = quantile(values, 0.25);
  const q3 = quantile(values, 0.75);
  return q1 === null || q3 === null ? null : q3 - q1;
}

/** Median of the absolute deviations from the median (raw, not scaled). */
export function medianAbsoluteDeviation(values) {
  const list = finite(values);
  const center = median(list);
  return center === null ? null : median(list.map((value) => Math.abs(value - center)));
}

// ---------------------------------------------------------------------------
// Scores
// ---------------------------------------------------------------------------

export function zScore(value, average, deviation) {
  if (![value, average, deviation].every(Number.isFinite) || deviation === 0) return null;
  return (value - average) / deviation;
}

/**
 * Modified z-score (Iglewicz & Hoaglin): 0.6745 · (x − median) / MAD.
 * Values above 3.5 are commonly treated as outliers.
 */
export function robustZScore(value, center, mad) {
  if (![value, center, mad].every(Number.isFinite) || mad === 0) return null;
  return (0.6745 * (value - center)) / mad;
}

// ---------------------------------------------------------------------------
// Distributions
// ---------------------------------------------------------------------------

// Lanczos approximation of ln Γ(x), accurate to about 15 digits for x > 0.
const LANCZOS = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905,
  -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
];

function logGamma(x) {
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - logGamma(1 - x);
  const shifted = x - 1;
  let series = LANCZOS[0];
  for (let index = 1; index < LANCZOS.length; index += 1) series += LANCZOS[index] / (shifted + index);
  const t = shifted + LANCZOS.length - 1.5;
  return 0.5 * Math.log(2 * Math.PI) + (shifted + 0.5) * Math.log(t) - t + Math.log(series);
}

// Continued fraction for the incomplete beta function (modified Lentz method).
function betaContinuedFraction(a, b, x) {
  const tiny = 1e-300;
  let c = 1;
  let d = 1 - ((a + b) * x) / (a + 1);
  if (Math.abs(d) < tiny) d = tiny;
  d = 1 / d;
  let result = d;

  for (let m = 1; m <= 300; m += 1) {
    const m2 = 2 * m;
    let term = (m * (b - m) * x) / ((a + m2 - 1) * (a + m2));
    d = 1 + term * d;
    c = 1 + term / c;
    if (Math.abs(d) < tiny) d = tiny;
    if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    result *= d * c;

    term = (-(a + m) * (a + b + m) * x) / ((a + m2) * (a + m2 + 1));
    d = 1 + term * d;
    c = 1 + term / c;
    if (Math.abs(d) < tiny) d = tiny;
    if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    const delta = d * c;
    result *= delta;
    if (Math.abs(delta - 1) < 1e-14) break;
  }
  return result;
}

// Regularized incomplete beta function I_x(a, b).
function regularizedBeta(x, a, b) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const front = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? (front * betaContinuedFraction(a, b, x)) / a : 1 - (front * betaContinuedFraction(b, a, 1 - x)) / b;
}

/** P(T ≤ t) for Student's t distribution with `df` degrees of freedom. */
export function studentTCdf(t, df) {
  if (!Number.isFinite(t) || !Number.isFinite(df) || df <= 0) return null;
  const tail = 0.5 * regularizedBeta(df / (df + t * t), df / 2, 0.5);
  return t >= 0 ? 1 - tail : tail;
}

/** Inverse of studentTCdf: the t with P(T ≤ t) = p. Found by bisection on the CDF. */
export function studentTQuantile(p, df) {
  if (!Number.isFinite(p) || p <= 0 || p >= 1 || !Number.isFinite(df) || df <= 0) return null;
  if (p === 0.5) return 0;

  let low = -1;
  let high = 1;
  while (studentTCdf(low, df) > p) low *= 2;
  while (studentTCdf(high, df) < p) high *= 2;
  for (let iteration = 0; iteration < 200 && high - low > 1e-12; iteration += 1) {
    const middle = (low + high) / 2;
    if (studentTCdf(middle, df) < p) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

/** Inverse of the standard normal CDF (Acklam's rational approximation, relative error < 1.2e-9). */
export function normalQuantile(p) {
  if (!Number.isFinite(p) || p <= 0 || p >= 1) return null;

  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const lowTail = 0.02425;

  if (p < lowTail) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p > 1 - lowTail) {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  const q = p - 0.5;
  const r = q * q;
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

// ---------------------------------------------------------------------------
// Regression
// ---------------------------------------------------------------------------

/**
 * Ordinary least squares fit y = intercept + slope · x. Needs at least 3 points and some spread in x.
 * Returns { slope, intercept, r2, standardError, n, predict(x), predictionInterval(x, confidence) }.
 * r2 is null when y is constant. predictionInterval gives the range for a new observation
 * at x with the given two-sided confidence (default 0.8), using the t distribution with n − 2 df.
 */
export function linearRegression(xs, ys) {
  const pairs = finitePairs(xs, ys);
  const n = pairs.length;
  if (n < 3) return null;

  const meanX = pairs.reduce((total, [x]) => total + x, 0) / n;
  const meanY = pairs.reduce((total, [, y]) => total + y, 0) / n;
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (const [x, y] of pairs) {
    sxx += (x - meanX) ** 2;
    sxy += (x - meanX) * (y - meanY);
    syy += (y - meanY) ** 2;
  }
  if (sxx === 0) return null;

  const slope = sxy / sxx;
  const intercept = meanY - slope * meanX;
  const sse = pairs.reduce((total, [x, y]) => total + (y - (intercept + slope * x)) ** 2, 0);
  const standardError = Math.sqrt(sse / (n - 2));
  const predict = (x) => intercept + slope * x;

  return {
    slope,
    intercept,
    r2: syy === 0 ? null : 1 - sse / syy,
    standardError,
    n,
    predict,
    predictionInterval(x, confidence = 0.8) {
      if (!Number.isFinite(x) || !(confidence > 0 && confidence < 1)) return null;
      const t = studentTQuantile(1 - (1 - confidence) / 2, n - 2);
      const margin = t * standardError * Math.sqrt(1 + 1 / n + (x - meanX) ** 2 / sxx);
      const value = predict(x);
      return { value, low: value - margin, high: value + margin };
    },
  };
}

/**
 * Theil–Sen estimator: the median of the slopes between all pairs of points, which is
 * robust to outliers. Needs at least 2 points with different x. Returns { slope, intercept, n, predict(x) }.
 */
export function theilSen(xs, ys) {
  const pairs = finitePairs(xs, ys);
  const slopes = [];
  for (let i = 0; i < pairs.length; i += 1) {
    for (let j = i + 1; j < pairs.length; j += 1) {
      const dx = pairs[j][0] - pairs[i][0];
      if (dx !== 0) slopes.push((pairs[j][1] - pairs[i][1]) / dx);
    }
  }
  if (slopes.length === 0) return null;

  const slope = median(slopes);
  const intercept = median(pairs.map(([x, y]) => y - slope * x));
  return { slope, intercept, n: pairs.length, predict: (x) => intercept + slope * x };
}

// ---------------------------------------------------------------------------
// Correlation
// ---------------------------------------------------------------------------

function correlationFromPairs(pairs) {
  const n = pairs.length;
  if (n < 3) return null;

  const meanX = pairs.reduce((total, [x]) => total + x, 0) / n;
  const meanY = pairs.reduce((total, [, y]) => total + y, 0) / n;
  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (const [x, y] of pairs) {
    sxx += (x - meanX) ** 2;
    syy += (y - meanY) ** 2;
    sxy += (x - meanX) * (y - meanY);
  }
  if (sxx === 0 || syy === 0) return null;

  const r = Math.max(-1, Math.min(1, sxy / Math.sqrt(sxx * syy)));
  if (Math.abs(r) === 1) return { r, n, pValue: 0 };

  // Two-sided test of r = 0: t = r·√(n − 2) / √(1 − r²) follows Student's t with n − 2 df.
  const t = (r * Math.sqrt(n - 2)) / Math.sqrt(1 - r * r);
  const pValue = 2 * (1 - studentTCdf(Math.abs(t), n - 2));
  return { r, n, pValue };
}

/** Pearson correlation with a two-sided p-value. Returns { r, n, pValue } or null. */
export function pearson(xs, ys) {
  return correlationFromPairs(finitePairs(xs, ys));
}

// Ranks starting at 1; tied values share the average of their ranks.
function ranks(values) {
  const order = values.map((value, index) => ({ value, index })).sort((a, b) => a.value - b.value);
  const result = new Array(values.length);
  let start = 0;
  while (start < order.length) {
    let end = start;
    while (end + 1 < order.length && order[end + 1].value === order[start].value) end += 1;
    const averageRank = (start + end) / 2 + 1;
    for (let position = start; position <= end; position += 1) result[order[position].index] = averageRank;
    start = end + 1;
  }
  return result;
}

/**
 * Spearman rank correlation (Pearson on ranks) with an approximate two-sided p-value
 * from the same t test; adequate from about 10 pairs. Returns { r, n, pValue } or null.
 */
export function spearman(xs, ys) {
  const pairs = finitePairs(xs, ys);
  const xRanks = ranks(pairs.map(([x]) => x));
  const yRanks = ranks(pairs.map(([, y]) => y));
  return correlationFromPairs(xRanks.map((rank, index) => [rank, yRanks[index]]));
}

/**
 * Benjamini–Hochberg adjustment for testing many hypotheses at once. Returns the adjusted
 * p-values (q-values) in the original order; compare them with the usual 0.05 threshold.
 * Entries that are not valid p-values stay null.
 */
export function benjaminiHochberg(pValues) {
  if (!Array.isArray(pValues)) return [];
  const valid = pValues
    .map((p, index) => ({ p, index }))
    .filter(({ p }) => typeof p === "number" && p >= 0 && p <= 1)
    .sort((a, b) => a.p - b.p);
  const adjusted = pValues.map(() => null);
  const m = valid.length;

  let running = 1;
  for (let rank = m; rank >= 1; rank -= 1) {
    const { p, index } = valid[rank - 1];
    running = Math.min(running, (p * m) / rank);
    adjusted[index] = running;
  }
  return adjusted;
}

// ---------------------------------------------------------------------------
// Simulation
// ---------------------------------------------------------------------------

/**
 * Seeded pseudo-random generator (mulberry32). Returns a function giving numbers in [0, 1).
 * The same seed always produces the same sequence, so simulations are reproducible.
 */
export function createRandom(seed = 1) {
  let state = Number.isFinite(seed) ? seed >>> 0 : 1;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Draws `count` items from `list` with replacement (bootstrap). Returns null for an empty list. */
export function sampleWithReplacement(list, count, random = Math.random) {
  if (!Array.isArray(list) || list.length === 0 || !Number.isInteger(count) || count < 0) return null;
  return Array.from({ length: count }, () => list[Math.floor(random() * list.length)]);
}

/**
 * Splits values into `binCount` equal-width bins between min and max (defaults: the data range).
 * Values outside the range go to the first or last bin. Returns [{ from, to, count, share }],
 * share being a percentage, or null when there are no values.
 */
export function histogram(values, binCount = 10, { min, max } = {}) {
  const list = finite(values);
  if (list.length === 0 || !Number.isInteger(binCount) || binCount < 1) return null;

  // reduce instead of Math.min(...list): spreading large simulation outputs can overflow the stack.
  const low = Number.isFinite(min) ? min : list.reduce((smallest, value) => Math.min(smallest, value), Infinity);
  const high = Number.isFinite(max) ? max : list.reduce((largest, value) => Math.max(largest, value), -Infinity);
  // With identical values every bin gets width 1, so the chart still has a scale.
  const width = high > low ? (high - low) / binCount : 1;
  const bins = Array.from({ length: binCount }, (_, index) => ({ from: low + index * width, to: low + (index + 1) * width, count: 0 }));

  for (const value of list) {
    const index = Math.min(binCount - 1, Math.max(0, Math.floor((value - low) / width)));
    bins[index].count += 1;
  }
  return bins.map((bin) => ({ ...bin, share: (bin.count / list.length) * 100 }));
}
