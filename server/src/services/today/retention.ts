import { todayKeyIst, indiaDayRange } from "../../utils/dates";

const DAY_MS = 86_400_000;

export function taskWindow(now = new Date()) {
  return {
    earliest: todayKeyIst(new Date(now.getTime() - 2 * DAY_MS)),
    latest: todayKeyIst(new Date(now.getTime() + DAY_MS)),
  };
}

// A task remains available on its date and the following two India dates.
export function taskExpiry(date: string) {
  return new Date(indiaDayRange(date).$gte.getTime() + 3 * DAY_MS);
}
