import { ChevronDown } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  count: string; // for example "4 skills"
  open: boolean;
  onToggle: () => void;
}

// The heading of a section of the Skills page: a button with a chevron that opens and closes the section.
export default function SectionHeader({ title, count, open, onToggle }: SectionHeaderProps) {
  return (
    <h2 className="text-xs font-semibold tracking-widest text-muted">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full items-center gap-2 rounded-md py-1 text-left hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
      >
        <span className="flex items-baseline gap-2">
          {title}
          <span className="font-normal tracking-normal">{count}</span>
        </span>
        <ChevronDown size={16} aria-hidden="true" className={`ml-auto shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
    </h2>
  );
}
