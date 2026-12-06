export interface TimeInterval {
  id: string;
  start: string;
  end: string;
  kind: "work" | "break";
  reason: "active" | "idle" | "unavailable" | "connection" | "closed" | "grace";
  corrected: boolean;
  editable: boolean;
}
export interface TimeDay {
  date: string;
  timezone: string;
  status: "working" | "idle" | "permission" | "closing" | "signed-off" | "disconnected" | "empty";
  signIn: string | null;
  signOff: string | null;
  workMs: number;
  breakMs: number;
  intervals: TimeInterval[];
  approximate: boolean;
}
export function durationLabel(ms: number): string {
  if (ms > 0 && ms < 60_000) return "<1 min";
  const minutes = Math.floor(ms / 60_000);
  if (minutes < 60) return `${minutes} min`;
  return `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
}
export function clockLabel(iso: string | null): string {
  return iso ? new Date(iso).toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }) : "—";
}
export const TIME_STATUS: Record<TimeDay["status"], string> = {
  working: "Working", idle: "On a break", permission: "Inactivity detection needed", closing: "Sign-off pending",
  "signed-off": "Signed off", disconnected: "Connection lost", empty: "No time recorded",
};
export interface WorkTimeConfig {
  idleMs: number;
  signOffGraceMs: number;
  signalTimeoutMs: number;
  heartbeatMs: number;
  retentionDays: number;
  breakDisplayMinMs: number;
  timezone: string;
}

