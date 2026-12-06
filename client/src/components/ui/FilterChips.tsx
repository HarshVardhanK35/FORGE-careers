export default function FilterChips<T extends string>({ options, value, onChange, label, className = "" }: {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((option) => <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onChange(option.value)} className={`rounded-full border px-3 py-1 text-xs font-medium focus-visible:outline-2 focus-visible:outline-accent ${value === option.value ? "border-accent bg-accent/15 text-accent" : "border-line text-muted hover:text-fg"}`}>{option.label}</button>)}
    </div>
  );
}
