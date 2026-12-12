import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatIstDate } from "../../lib/dates";
import { nextDay } from "../../lib/today";
import Button from "./Button";

interface DateNavigationProps {
  date: string;
  minDate: string;
  maxDate: string;
  onDateChange: (date: string) => void;
  label: string;
  disabled?: boolean;
  className?: string;
}

export default function DateNavigation({ date, minDate, maxDate, onDateChange, label, disabled = false, className = "" }: DateNavigationProps) {
  function move(offset: number) {
    const next = nextDay(date, offset);
    if (!disabled && next >= minDate && next <= maxDate) onDateChange(next);
  }

  return (
    <nav aria-label={label} className={`flex min-w-0 items-center gap-1.5 sm:gap-2 ${className}`}>
      <Button size="sm" variant="secondary" aria-label="Previous day" title="Previous day" className="h-8 w-8 !p-0" disabled={disabled || date <= minDate} onClick={() => move(-1)}>
        <ChevronLeft size={16} aria-hidden="true" />
      </Button>
      <span aria-label={`${label} (India time)`} aria-live="polite" aria-atomic="true" className="min-w-24 text-center text-xs font-medium tabular-nums sm:text-sm">
        {formatIstDate(date)}
      </span>
      <Button size="sm" variant="secondary" aria-label="Next day" title="Next day" className="h-8 w-8 !p-0" disabled={disabled || date >= maxDate} onClick={() => move(1)}>
        <ChevronRight size={16} aria-hidden="true" />
      </Button>
    </nav>
  );
}
