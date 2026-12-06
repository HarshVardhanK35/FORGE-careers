import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { usePageTitle } from "../context/PageHeaderContext";
import { useNow } from "../hooks/useNow";
import { istDateKey } from "../lib/dates";
import { api, errorMessage } from "../lib/api";
import { clockLabel, durationLabel } from "../lib/workTime";
import type { TimeDay, TimeInterval } from "../lib/workTime";
import Button from "../components/ui/Button";
import Panel from "../components/ui/Panel";
import ConfirmModal from "../components/ui/ConfirmModal";
import LoadError from "../components/ui/LoadError";
import { LoadingText } from "../components/ui/Spinner";
import { DetectionNotice } from "../components/home/WorkTimePanel";
import BackLink from "../components/ui/BackLink";
import PanelPager from "../components/home/PanelPager";
import { paginate } from "../lib/pagination";
import FilterChips from "../components/ui/FilterChips";
import { nextDay } from "../lib/today";
import { workTimeDayQuery, workTimeKey } from "../lib/queries";
import { useWorkTime } from "../context/WorkTimeContext";

const REASONS = { active: "Device active", idle: "Device inactive", unavailable: "Inactivity detection unavailable", connection: "Connection gap", closed: "FORGE tabs closed", grace: "Sign-off grace" };
const PAGE_SIZE = 8;
const FILTERS = [{ value: "all", label: "All" }, { value: "work", label: "Work" }, { value: "break", label: "Breaks" }] as const;
type TimelineFilter = typeof FILTERS[number]["value"];

export default function TimeLogPage() {
  usePageTitle("Time log");
  const { config } = useWorkTime();
  const now = useNow();
  const today = istDateKey(new Date(now).toISOString());
  const earliest = nextDay(today, -((config?.retentionDays ?? 1) - 1));
  const [selected, setSelected] = useState<string | null>(null);
  const date = selected && selected >= earliest && selected <= today ? selected : today;
  const [filter, setFilter] = useState<TimelineFilter>("all");
  const [pagination, setPagination] = useState({ date, filter, page: 0 });
  const [correcting, setCorrecting] = useState<{ date: string; interval: TimeInterval } | null>(null);
  const client = useQueryClient();
  const query = useQuery({ ...workTimeDayQuery(date), enabled: !!config });
  const correction = useMutation({
    mutationFn: (item: { date: string; interval: TimeInterval }) => api.patch<TimeDay>("/time/connection-gap", { date: item.date, intervalId: item.interval.id, worked: !item.interval.corrected }),
    onSuccess: () => { setCorrecting(null); void client.invalidateQueries({ queryKey: workTimeKey }); },
  });
  const data = query.data;
  const displayThreshold = config?.breakDisplayMinMs ?? Infinity;
  // Display filtering never changes stored evidence, corrections or the daily totals.
  const visible = (config ? data?.intervals ?? [] : []).filter((item) =>
    (filter === "all" || item.kind === filter) &&
    (item.kind === "work" || item.reason === "connection" || new Date(item.end).getTime() - new Date(item.start).getTime() > displayThreshold),
  ).sort((a, b) => new Date(b.start).getTime() - new Date(a.start).getTime());
  const { pages, page, entries, start, end } = paginate(visible, PAGE_SIZE, pagination.date === date && pagination.filter === filter ? pagination.page : 0);
  function chooseDate(next: string) {
    if (next < earliest || next > today) return;
    setSelected(next === today ? null : next);
    setPagination({ date: next, filter, page: 0 });
  }
  return (
    <div className="mx-auto flex max-w-250 flex-col gap-4">
      <div className="sticky -top-4 -mt-4 z-20 flex items-center justify-between gap-3 bg-canvas pb-2 pt-4 md:-top-8 md:-mt-8 md:pt-8">
        <BackLink to="/" inline className="pb-0!">Home</BackLink>
        <div className="flex min-w-0 items-center gap-2">
          <label className="sr-only text-xs text-muted sm:not-sr-only" htmlFor="time-date">India date</label>
          <input id="time-date" type="date" disabled={!config} value={date} min={earliest} max={today} onChange={(event) => { if (event.target.value) chooseDate(event.target.value); }} className="w-36 min-w-0 rounded-lg border border-line bg-panel p-2 text-sm sm:w-auto" />
          {date !== today && <Button size="sm" variant="secondary" onClick={() => chooseDate(today)}>Today</Button>}
        </div>
      </div>
      <p className="text-xs text-muted">{config ? `Last ${config.retentionDays} India dates only, including today. Older time logs are deleted automatically.` : "Loading tracking settings…"}</p>
      <DetectionNotice />
      {query.isPending && <LoadingText>Loading time log…</LoadingText>}
      {query.isError && <LoadError message="The time log could not be loaded." onRetry={() => query.refetch()} />}
      {data && config && <>
        <Panel as="h2" compact title={date === today ? "Today" : date}>
          <dl className="grid grid-cols-2 gap-y-3 text-center sm:grid-cols-4 sm:divide-x sm:divide-line">
            {[['Worked', durationLabel(data.workMs)], ['Breaks', durationLabel(data.breakMs)], ['Sign-in', clockLabel(data.signIn)], ['Sign-off', clockLabel(data.signOff)]].map(([label, value]) => (
              <div key={label} className="flex flex-col items-center justify-center px-2"><dt className="text-xs text-muted">{label}</dt><dd className="mt-1 text-lg font-semibold leading-6 tabular-nums">{value}</dd></div>
            ))}
          </dl>
        </Panel>
        <Panel as="h2" title="Daily timeline">
          <FilterChips options={FILTERS} value={filter} label="Timeline filter" onChange={(next) => { setFilter(next); setPagination({ date, filter: next, page: 0 }); }} />
          <p className="text-xs text-muted">Newest first. Ordinary breaks appear only when longer than {durationLabel(config.breakDisplayMinMs)}; connection gaps always appear. Totals include all recorded time.</p>
          {!data.intervals.length && <p className="text-sm text-muted">No tracking recorded for this day. Past time is not filled in automatically.</p>}
          {!!data.intervals.length && !visible.length && <p className="text-sm text-muted">No entries match this filter and display rule.</p>}
          <ol className="flex flex-col divide-y divide-line">
            {entries.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium"><span className={item.kind === "work" ? "text-ok" : "text-muted"}>{item.kind === "work" ? "Work" : "Break"}</span> · {clockLabel(item.start)}–{clockLabel(item.end)}</p>
                  <p className="mt-1 text-xs text-muted">{REASONS[item.reason]}{item.corrected ? " · Changed to offline work" : ""} · {durationLabel(new Date(item.end).getTime() - new Date(item.start).getTime())}</p>
                </div>
                {item.editable && <Button size="sm" variant="secondary" onClick={() => { correction.reset(); setCorrecting({ date, interval: item }); }}>{item.corrected ? "Restore break" : "Count as offline work"}</Button>}
              </li>
            ))}
          </ol>
          {!!visible.length && <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
            <p className="text-xs text-muted">Showing {start + 1}–{end} of {visible.length} entries</p>
            <PanelPager page={page} pages={pages} label="Timeline" onChange={(next) => setPagination({ date, filter, page: next })} />
          </div>}
        </Panel>
      </>}
      {config && <p className="text-xs leading-relaxed text-muted">Times use India Standard Time. {durationLabel(config.idleMs)} of device inactivity becomes a break from the estimated last activity. Tab-close gaps are breaks when you return; otherwise sign-off is {durationLabel(config.signOffGraceMs)} after closing. Missing signals are breaks. Only completed connection gaps can be changed to work, and only if you actually worked offline. Browser suspension and close detection can make timestamps approximate.</p>}
      {correcting && <ConfirmModal title={correcting.interval.corrected ? "Restore this break?" : "Did you work offline?"} message={correcting.interval.corrected ? "This interval will count as a connection break again." : "Count this entire connection gap as work only if you genuinely worked throughout it. The original connection record is retained."} confirmLabel={correcting.interval.corrected ? "Restore break" : "I worked offline"} busy={correction.isPending} error={correction.isError ? errorMessage(correction.error) : ""} onClose={() => { if (!correction.isPending) setCorrecting(null); }} onConfirm={() => correction.mutate(correcting)} />}
    </div>
  );
}
