import { useEffect, useState } from "react";
import { Timer } from "lucide-react";

import { formatClock } from "../../lib/practice";

// An optional, quiet timer for a task with a time box. Start counts down; nothing happens at zero except a soft message.
// The page gives it a new key for every task, so a new task starts with a fresh timer.
export default function TimerButton({ minutes }: { minutes: number }) {
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setSecondsLeft((left) => {
        if (left <= 1) {
          setRunning(false);
          return 0;
        }
        return left - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running]);

  const finished = secondsLeft === 0;
  const lowTime = running && secondsLeft <= 300;

  function toggle() {
    if (finished) {
      setSecondsLeft(minutes * 60);
      return;
    }
    setRunning((value) => !value);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-accent ${
        lowTime ? "border-warn text-warn" : "border-line text-muted hover:text-fg"
      }`}
    >
      <Timer size={14} aria-hidden="true" />
      {finished ? "Time is up. Reset" : running ? `${formatClock(secondsLeft)} · Pause` : secondsLeft === minutes * 60 ? `Start ${formatClock(secondsLeft)} timer` : `${formatClock(secondsLeft)} · Resume`}
    </button>
  );
}
