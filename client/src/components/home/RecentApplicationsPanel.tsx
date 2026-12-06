import { Link } from "react-router-dom";
import type { UseQueryResult } from "@tanstack/react-query";
import type { ApplicationSummary } from "../../lib/types";
import { formatDate } from "../../lib/dates";
import Panel from "../ui/Panel";
import { LoadingText } from "../ui/Spinner";

export default function RecentApplicationsPanel({ query }: { query: UseQueryResult<ApplicationSummary[]> }) {
  return (
    <Panel as="h2" compact title="Recent applications" className="min-w-0 lg:h-full lg:gap-2 lg:p-3" action={<Link to="/tracker" className="text-xs text-accent">View all</Link>}>
      {query.isPending && <LoadingText>Loading applications…</LoadingText>}
      {query.isError && <p className="text-xs text-bad">The applications could not be loaded.</p>}
      {query.data?.length === 0 && <p className="my-auto text-sm text-muted">No applications yet. Add a job and mark it as applied.</p>}
      {!!query.data?.length && <ul className="grid min-h-0 gap-2 sm:grid-cols-3 lg:flex-1 lg:grid-cols-3">
        {query.data.slice(0, 3).map((item) => (
          <li key={item._id} className="min-w-0">
            <Link to={`/tracker/${item._id}`} title={`${item.jobId.title} at ${item.jobId.company}`} className="flex h-full min-w-0 flex-col justify-center gap-2 rounded-lg border border-line bg-canvas p-3 transition-colors focus-visible:outline-2 focus-visible:outline-accent hover:border-accent/40 hover:bg-accent/5 lg:p-2">
              <span className="truncate text-sm font-medium">{item.jobId.title}</span>
              <span className="flex min-w-0 items-center justify-between gap-2 text-xs text-muted">
                <span className="min-w-0 truncate">{item.jobId.company}</span>
                <span className="shrink-0 tabular-nums">{formatDate(item.appliedAt)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>}
    </Panel>
  );
}
