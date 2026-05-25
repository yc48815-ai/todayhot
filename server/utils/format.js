export function formatHeat(num) {
  if (num == null || Number.isNaN(Number(num))) return undefined;
  const n = Number(num);
  if (n >= 100000000) return `${(n / 100000000).toFixed(1)}亿`;
  if (n >= 10000) return `${Math.round(n / 10000)}万`;
  return String(n);
}
