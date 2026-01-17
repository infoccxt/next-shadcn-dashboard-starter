export const ISO_BASE = Date.UTC(2025, 11, 1, 0, 0, 0);

export function isoDays(
  daysFromBase: number,
  hour = 0,
  minute = 0,
  second = 0
) {
  const ms = ISO_BASE + daysFromBase * 86_400_000;
  const d = new Date(ms);
  d.setUTCHours(hour, minute, second, 0);
  return d.toISOString();
}
