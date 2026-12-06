import { useState } from "react";
import { Link } from "react-router-dom";
import { BellRing } from "lucide-react";
import type { UseQueryResult } from "@tanstack/react-query";
import type { FollowUp } from "../../lib/types";
import { formatDate } from "../../lib/dates";
import { usePanelRows } from "../../hooks/usePanelRows";
import Panel from "../ui/Panel";
import { LoadingText } from "../ui/Spinner";
import PanelPager from "./PanelPager";
import { paginate } from "../../lib/pagination";

export default function FollowUpsPanel({ query }: { query: UseQueryResult<FollowUp[]> }) {
  const { rows, setElement } = usePanelRows(72, 2);
  const [requestedPage, setPage] = useState(0);
  const items = query.data ?? [];
  const { pages, page, entries } = paginate(items, rows, requestedPage);
  return (
    <Panel as="h2" compact title="Follow-ups due" className="min-h-0 min-w-0 lg:h-full lg:gap-2 lg:p-3">
      <div ref={setElement} className="min-h-0 lg:flex-1">
        {query.isPending && <LoadingText>Loading follow-ups…</LoadingText>}
        {query.isError && <p className="text-xs text-bad">The follow-ups could not be loaded.</p>}
        {query.data && !items.length && <div className="flex h-full items-center justify-center py-4 text-sm text-muted">Nothing due today.</div>}
        <ul className="flex flex-col gap-2">
          {entries.map((item) => (
            <li key={item._id} className="min-h-16 shrink-0 lg:h-16">
              <Link to={`/tracker/${item._id}`} title={`${item.jobId.title} at ${item.jobId.company}`} className="flex h-full min-h-16 items-center gap-3 rounded-lg border border-line bg-canvas px-3 py-2 transition-colors hover:border-accent/40 hover:bg-accent/5 focus-visible:outline-2 focus-visible:outline-accent">
                <BellRing size={14} className="shrink-0 text-warn" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{item.jobId.title}</span>
                  <span className="mt-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 lg:flex-nowrap">
                    <span className="min-w-16 flex-1 truncate text-xs text-muted">{item.jobId.company}</span>
                    {item.followUpDate && <span className="shrink-0 rounded-md border border-warn/20 bg-warn/5 px-1.5 py-0.5 text-[10px] font-medium text-warn">Due {formatDate(item.followUpDate)}</span>}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {items.length > 0 && <PanelPager page={page} pages={pages} onChange={setPage} label="Follow-ups" />}
    </Panel>
  );
}
