// Benchmark results from the latest evaluation run (50 controls).
// Values are percentages in the range 0–100.
export const BENCHMARKS = {
  microPrecision: 25.81,
  microRecall: 80.0,
  microF1: 39.02,
  macroPrecision: 69.29,
  macroRecall: 91.67,
  macroF1: 67.9,
  exactMatch: 58.0,
  acceptableCoverage: 88.0,
};

export const formatPercent = (value) => `${value.toFixed(2)}%`;
