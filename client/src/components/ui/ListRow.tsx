import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// One row of a list on the left of a split page (jobs, resumes, applications): a link to the item, the content on the left,
// and an arrow with a date on the right. The row of the open item is highlighted by its address.
export default function ListRow({ to, date, children }: { to: string; date: string; children: ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-stretch gap-3 rounded-xl border bg-panel p-4 focus-visible:outline-2 focus-visible:outline-accent ${
          isActive ? "border-accent" : "border-line hover:border-muted"
        }`
      }
    >
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
      {/* the arrow at the top right, the date at the bottom right */}
      <div className="flex shrink-0 flex-col items-end justify-between gap-3">
        <ChevronRight size={16} className="text-muted" aria-hidden="true" />
        <span className="text-xs text-muted">{date}</span>
      </div>
    </NavLink>
  );
}
