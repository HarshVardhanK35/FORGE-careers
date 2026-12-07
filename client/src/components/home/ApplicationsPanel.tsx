import { CheckCircle2 } from "lucide-react";
import type { UseQueryResult } from "@tanstack/react-query";
import SummaryPanel from "./SummaryPanel";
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

export default function ApplicationsPanel({ checklist, stats }: {
  checklist: UseQueryResult<DayChecklist>;
  stats: UseQueryResult<ApplicationStats>;
}) {
  const data = checklist.data;
  const application = data?.applications;

  return (
    <SummaryPanel title="Applications" actionTo="/profile" actionLabel="Change goal"
      titleSuffix={application && <span className="inline-flex shrink-0 items-center gap-1.5" title={data?.date}>
        <span className="whitespace-nowrap text-lg font-semibold tabular-nums" aria-label={`Applications: ${application.count} of ${application.goal}`}>
          {application.count}<span className="text-sm font-normal text-muted">/{application.goal}</span>
        </span>
        {application.done && <CheckCircle2 size={14} aria-label="Application goal completed" className="text-ok" />}
      </span>}
      metrics={stats.data ? [
        { label: "This week", value: lastSevenDays(stats.data.perDay) },
        { label: "Total", value: stats.data.total },
      ] : undefined}>
      {checklist.isPending && <LoadingText>Loading progress...</LoadingText>}
      {checklist.isError && <LoadError message="Application progress could not be loaded." onRetry={() => checklist.refetch()} />}
      {stats.isPending && <LoadingText>Loading totals...</LoadingText>}
      {stats.isError && <LoadError message="Application totals could not be loaded." onRetry={() => stats.refetch()} />}
    </SummaryPanel>
  );
}
