import { Link } from "react-router-dom";
import type { UseQueryResult } from "@tanstack/react-query";
import type { ApplicationSummary } from "../../lib/types";
import { formatDate } from "../../lib/dates";
import SummaryPanel from "./SummaryPanel";
import { LoadingText } from "../ui/Spinner";

export default function RecentApplicationsPanel({ query }: { query: UseQueryResult<ApplicationSummary[]> }) {
  return (
    <SummaryPanel title="Recent applications" className="lg:h-full" actionTo="/tracker" actionLabel="View all">
      {query.isPending && <LoadingText>Loading applications…</LoadingText>}
      {query.isError && <p className="text-xs text-bad">The applications could not be loaded.</p>}
      {query.data?.length === 0 && <p className="my-auto text-sm text-muted">No applications yet. Add a job and mark it as applied.</p>}
      {!!query.data?.length && <ul className="grid min-h-0 gap-2 sm:grid-cols-3 lg:flex-1 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-line">
        {query.data.slice(0, 3).map((item) => (
          <li key={item._id} className="min-w-0">
            <Link to={`/tracker/${item._id}`} title={`${item.jobId.title} at ${item.jobId.company}`} className="flex h-full min-w-0 flex-col justify-center gap-2 rounded-lg border border-line bg-canvas p-3 transition-colors focus-visible:outline-2 focus-visible:outline-accent hover:border-accent/40 hover:bg-accent/5 lg:gap-1 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-3 lg:py-2 lg:hover:bg-accent/5">
              <span className="truncate text-sm font-medium">{item.jobId.title}</span>
              <span className="flex min-w-0 items-center justify-between gap-2 text-xs text-muted lg:flex-col lg:items-start lg:gap-1">
                <span className="min-w-0 truncate">{item.jobId.company}</span>
                <span className="shrink-0 tabular-nums">{formatDate(item.appliedAt)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>}
    </SummaryPanel>
  );
}
