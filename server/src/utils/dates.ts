const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

// today's date in India time, like "2026-11-17"
export function todayKeyIst(now = new Date()): string {
  return new Date(now.getTime() + IST_OFFSET_MS).toISOString().slice(0, 10);
}

export function indiaDayRange(day: string) {
  const start = new Date(`${day}T00:00:00+05:30`);
  return { $gte: start, $lt: new Date(start.getTime() + 86_400_000) };
}
