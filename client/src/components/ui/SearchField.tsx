import { useId } from "react";
import { Search, X } from "lucide-react";

export default function SearchField({ value, onChange, label, placeholder = label, maxLength = 50,
  autoFocus = false, showLabel = false, onClear, clearLabel = "Clear search", className = "h-9", labelClassName = "" }: {
  value: string;
  onChange: (text: string) => void;
  label: string;
  placeholder?: string;
  maxLength?: number;
  autoFocus?: boolean;
  showLabel?: boolean;
  onClear?: () => void;
  clearLabel?: string;
  className?: string;
  labelClassName?: string;
}) {
  const id = useId();
  return <div className="flex min-w-0 flex-col gap-1.5">
    {showLabel && <label htmlFor={id} className={`text-sm font-medium text-fg ${labelClassName}`}>{label}</label>}
    <div className="relative">
      <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
      <input id={id} type="text" autoFocus={autoFocus} aria-label={showLabel ? undefined : label} value={value} maxLength={maxLength} placeholder={placeholder} autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
        className={`w-full rounded-lg border bg-canvas pl-9 pr-10 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none ${autoFocus ? "border-accent" : "border-line"} ${className}`} />
      {(value || onClear) && <div className="absolute inset-y-0 right-0 flex items-center pr-2">
        <button type="button" aria-label={clearLabel} onClick={() => { onChange(""); onClear?.(); }} className="rounded-md p-1 text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"><X size={16} aria-hidden="true" /></button>
      </div>}
    </div>
  </div>;
}
