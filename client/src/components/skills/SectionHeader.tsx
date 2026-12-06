import { ChevronDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  count: string; // for example "4 skills"
  open: boolean;
  onToggle: () => void;
  icon: LucideIcon;
  description: string;
  mobileDescription?: string;
  progress?: { done: number; total: number };
}

// The heading of a section of the Skills page: a button with a chevron that opens and closes the section.
export default function SectionHeader({ title, count, open, onToggle, icon: Icon, description, mobileDescription, progress }: SectionHeaderProps) {
  const percent = progress && progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;
  return (
    <h2>
      <button
        type="button"
        aria-expanded={open}
        aria-label={`${title}, ${count}`}
        onClick={onToggle}
        className={`flex w-full items-start gap-3 rounded-xl border bg-panel p-4 text-left transition-colors hover:border-muted focus-visible:outline-2 focus-visible:outline-accent ${open ? "border-accent/50" : "border-line"}`}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent"><Icon size={18} aria-hidden="true" /></span>
        <span className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="text-xs font-semibold tracking-wide text-fg">{title}</span>
          <span className="text-xs font-normal leading-relaxed text-muted">
            {mobileDescription ? <><span className="md:hidden">{mobileDescription}</span><span className="hidden md:inline">{description}</span></> : description}
          </span>
          {progress && <span className="mt-1 flex flex-col gap-1.5">
            <span className="text-xs font-normal text-muted">{progress.total > 0 ? `${progress.done} of ${progress.total} topics completed` : "Topics coming soon"}</span>
            <span role="progressbar" aria-label={`${title} topic progress`} aria-valuemin={0} aria-valuemax={progress.total || 1} aria-valuenow={progress.done} className="h-1 overflow-hidden rounded-full bg-line">
              <span className={`block h-full rounded-full ${percent === 100 ? "bg-ok" : "bg-accent"}`} style={{ width: `${percent}%` }} />
            </span>
          </span>}
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <span className="rounded-full border border-line px-2 py-0.5 text-xs font-normal text-muted">{count}</span>
          <ChevronDown size={16} aria-hidden="true" className={`text-muted transition-transform ${open ? "rotate-180" : ""}`} />
        </span>
      </button>
    </h2>
  );
}
