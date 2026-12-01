import { useEffect, useState } from "react";
import { Timer } from "lucide-react";

import { formatClock } from "../../lib/practice";

// An optional, quiet stopwatch: it counts up from 00:00 with no limit, so he sees how long a task really takes him.
// Start, Pause and Resume; a long press is not needed. The page gives it a new key for every item, so a new item starts at 00:00.
export default function TimerButton() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setElapsed((seconds) => seconds + 1), 1000);
    return () => clearInterval(timer);
  }, [running]);

  return (
    <button
      type="button"
      onClick={() => setRunning((value) => !value)}
      className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
    >
      <Timer size={14} aria-hidden="true" />
      {running ? `${formatClock(elapsed)} · Pause` : elapsed === 0 ? "Start timer" : `${formatClock(elapsed)} · Resume`}
    </button>
  );
}
