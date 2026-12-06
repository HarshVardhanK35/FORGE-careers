import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import type { UseQueryResult } from "@tanstack/react-query";
import Panel from "../ui/Panel";
import LoadError from "../ui/LoadError";
import { LoadingText } from "../ui/Spinner";
import type { ApplicationStats } from "../../lib/types";
import type { DayChecklist } from "../../lib/today";
import { istDateKey } from "../../lib/dates";

function lastSevenDays(perDay: ApplicationStats["perDay"]): number {
  const days = new Set<string>();
  for (let i = 0; i < 7; i++) days.add(istDateKey(new Date(Date.now() - i * 86_400_000).toISOString()));
  return perDay.filter((day) => days.has(day.date)).reduce((sum, day) => sum + day.count, 0);
}

export default function ApplicationsPanel({ checklist, stats, today }: {
  checklist: UseQueryResult<DayChecklist>;
  stats: UseQueryResult<ApplicationStats>;
  today: string;
}) {
  const data = checklist.data;
  const application = data?.applications;
  const label = data && data.date !== today
    ? new Date(`${data.date}T00:00:00+05:30`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" })
    : "Today";

  return (
    <Panel as="h2" compact title="Applications" action={<Link to="/jobs" className="rounded text-xs text-accent focus-visible:outline-2 focus-visible:outline-accent">Open jobs</Link>}>
      {checklist.isPending && <LoadingText>Loading progress...</LoadingText>}
      {checklist.isError && <LoadError message="Application progress could not be loaded." onRetry={() => checklist.refetch()} />}
      {application && <>
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs text-muted">{label}</p>
            <p className="mt-1 text-3xl font-semibold tabular-nums" aria-label={`Applications: ${application.count} of ${application.goal}`}>
              {application.count}<span className="text-base font-normal text-muted"> / {application.goal}</span>
            </p>
          </div>
          {application.done && <span className="flex items-center gap-1 text-xs font-medium text-ok"><CheckCircle2 size={14} aria-hidden="true" />Completed</span>}
        </div>
        <progress aria-label="Application goal" max={application.goal} value={Math.min(application.count, application.goal)} className="h-1.5 w-full appearance-none overflow-hidden rounded-full [&::-webkit-progress-bar]:bg-line [&::-webkit-progress-value]:bg-accent [&::-moz-progress-bar]:bg-accent" />
        <p className="text-xs text-muted">Updates automatically. <Link to="/profile" className="rounded text-accent focus-visible:outline-2 focus-visible:outline-accent">Change goal</Link></p>
      </>}
      {stats.isPending && <LoadingText>Loading totals...</LoadingText>}
      {stats.isError && <LoadError message="Application totals could not be loaded." onRetry={() => stats.refetch()} />}
      {stats.data && <dl className="grid grid-cols-2 gap-3 border-t border-line pt-3 text-center">
        <div><dt className="text-xs text-muted">This week</dt><dd className="mt-1 text-lg font-semibold tabular-nums">{lastSevenDays(stats.data.perDay)}</dd></div>
        <div><dt className="text-xs text-muted">Total</dt><dd className="mt-1 text-lg font-semibold tabular-nums">{stats.data.total}</dd></div>
      </dl>}
    </Panel>
  );
}
