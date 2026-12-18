export function asNumber(value: number | bigint): number {
  return typeof value === "bigint" ? Number(value) : value;
}

export function parsePositiveNumber(value: unknown, fallback: number): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return fallback;
  return parsed;
}
