import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Panel from "../ui/Panel";

// Shared presentation for Home's metrics and application-list summaries.
export default function SummaryPanel({ title, titleSuffix, actionTo, actionLabel, status, metrics, className = "", children }: {
  title: string;
  titleSuffix?: ReactNode;
  actionTo?: string;
  actionLabel?: string;
  status?: ReactNode;
  metrics?: { label: string; value: ReactNode }[];
  children?: ReactNode;
  className?: string;
}) {
  return <Panel as="h2" compact title={title} titleSuffix={titleSuffix} className={`min-h-0 min-w-0 lg:gap-2 lg:p-3 ${className}`}
    action={<div className="flex h-7 shrink-0 items-center gap-3">
      {status}
      {actionTo && actionLabel && <Link to={actionTo} className="shrink-0 rounded text-xs text-accent focus-visible:outline-2 focus-visible:outline-accent">{actionLabel}</Link>}
    </div>}>
    {children}
    {metrics && <dl className="grid grid-cols-2 gap-3 border-t border-line pt-2 text-center">
      {metrics.map(({ label, value }) => <div key={label} className="min-w-0">
        <dt className="text-xs text-muted">{label}</dt>
        <dd className="mt-1 text-xl font-semibold tabular-nums">{value}</dd>
      </div>)}
    </dl>}
  </Panel>;
}
