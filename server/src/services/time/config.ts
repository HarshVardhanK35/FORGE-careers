export const TIME_CONFIG = {
  idleMs: 5 * 60_000,
  signOffGraceMs: 10 * 60_000,
  signalTimeoutMs: 90_000,
  heartbeatMs: 30_000,
  retentionDays: 7,
  // This is a display rule, separate from the device inactivity threshold.
  breakDisplayMinMs: 5 * 60_000,
  timezone: "Asia/Kolkata",
} as const;
