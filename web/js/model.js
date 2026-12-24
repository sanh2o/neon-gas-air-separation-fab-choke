export function airM3PerLitre(ppm, recovery = 0.65) {
  if (ppm <= 0 || recovery <= 0) return Infinity;
  return (1e-3 / (ppm * 1e-6)) / recovery;
}
export function shockPriceMultiplier(shockFrac, elasticity = 0.12, recycleFrac = 0.3) {
  const netGap = Math.max(0, shockFrac * (1 - recycleFrac));
  return Math.pow(1 - Math.min(0.85, netGap), -1 / Math.max(0.05, elasticity) * 0.35);
}
export function fabDeficitMonths(stockMonths, shockFrac, recycleFrac = 0.3) {
  const netGap = shockFrac * (1 - recycleFrac);
  return netGap <= 0.01 ? Infinity : stockMonths / netGap;
}
