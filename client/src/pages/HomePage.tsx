import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { BellRing, ChevronRight, Plus } from "lucide-react";

import ApplicationsPanel from "../components/home/ApplicationsPanel";
import TodayPanel from "../components/home/TodayPanel";
import AddJobModal from "../components/jobs/AddJobModal";
import StageBadge from "../components/tracker/StageBadge";
import Button from "../components/ui/Button";
import MobileActionBar from "../components/ui/MobileActionBar";
import { LoadingText } from "../components/ui/Spinner";
import { HeaderAction, usePageTitle } from "../context/PageHeaderContext";
import { api } from "../lib/api";
import { formatDate, istDateKey } from "../lib/dates";
import type { ApplicationStats, ApplicationSummary, FollowUp } from "../lib/types";
import Panel from "../components/ui/Panel";
import { useNow } from "../hooks/useNow";
import type { DayChecklist } from "../lib/today";

// The Home page: today's tasks, application progress, follow-ups and the latest three applications.
export default function HomePage() {
  usePageTitle("Home");
  const [adding, setAdding] = useState(false); // the Add job modal is open

  const stats = useQuery({
    queryKey: ["applications", "stats"],
    queryFn: () => api.get<ApplicationStats>("/applications/stats"),
  });

  const followUps = useQuery({
    queryKey: ["applications", "follow-ups"],
    queryFn: () => api.get<FollowUp[]>("/applications/follow-ups"),
  });

  // the same cached list as the Tracker page; only the newest three are shown here
  const recent = useQuery({
    queryKey: ["applications", "list", "all"],
    queryFn: () => api.get<ApplicationSummary[]>("/applications"),
  });

  const now = useNow();
  const today = istDateKey(new Date(now).toISOString());
  // A null selection follows India midnight; choosing an older date keeps that day open.
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const date = selectedDate ?? today;
  const checklist = useQuery({
    queryKey: ["applications", "today", date],
    queryFn: () => api.get<DayChecklist>(`/today?date=${date}`),
    refetchInterval: 30_000,
  });
  const addJob = () => setAdding(true);

  return (
    <div className="flex min-h-full flex-col gap-4">
      <HeaderAction>
        <div className="hidden md:block">
          <Button size="sm" onClick={addJob}>
            <Plus size={16} aria-hidden="true" />
            Add job
          </Button>
        </div>
      </HeaderAction>
      {adding && <AddJobModal onClose={() => setAdding(false)} />}

      <div className="grid items-start gap-4 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
          <TodayPanel date={date} today={today} checklist={checklist} onDateChange={(day) => setSelectedDate(day === today ? null : day)} />
          <Panel as="h2" compact title="Recent applications">
            {recent.isPending && <LoadingText>Loading…</LoadingText>}
            {recent.isError && <p className="text-sm text-bad">The applications could not be loaded.</p>}
            {recent.data && recent.data.length === 0 && (
              <div className="flex flex-col items-start gap-3">
                <p className="text-sm text-muted">Nothing yet. Add a job, and mark it as applied.</p>
                <Button variant="secondary" size="sm" onClick={addJob}>
                  <Plus size={14} aria-hidden="true" />
                  Add job
                </Button>
              </div>
            )}
            {recent.data && recent.data.length > 0 && (
              <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {recent.data.slice(0, 3).map((application) => (
                  <li key={application._id}>
                    <Link
                      to={`/tracker/${application._id}`}
                      className="flex h-full flex-col gap-3 rounded-lg border border-line bg-canvas p-3 hover:border-muted focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <span className="flex items-start gap-2">
                        <span className="min-w-0 flex-1">
                          <span className="block break-words text-sm font-medium">{application.jobId.title}</span>
                          <span className="mt-0.5 block break-words text-xs text-muted">{application.jobId.company}</span>
                        </span>
                        <ChevronRight size={16} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                      </span>
                      <span className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1">
                        <StageBadge stage={application.stage} />
                        <span className="text-xs text-muted">{formatDate(application.appliedAt)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <ApplicationsPanel checklist={checklist} stats={stats} today={today} />
          <Panel as="h2" compact title="Follow-ups due">
            {followUps.isPending && <LoadingText>Loading…</LoadingText>}
            {followUps.isError && <p className="text-sm text-bad">The follow-ups could not be loaded.</p>}
            {followUps.data && followUps.data.length === 0 && <p className="text-sm text-muted">Nothing due today.</p>}
            {followUps.data && followUps.data.length > 0 && (
              <ul className="flex flex-col gap-2">
                {followUps.data.map((item) => (
                  <li key={item._id}>
                    <Link
                      to={`/tracker/${item._id}`}
                      className="flex items-center gap-2 rounded-lg border border-line bg-canvas p-3 hover:border-muted focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <BellRing size={14} className="shrink-0 text-warn" aria-hidden="true" />
                      <span className="min-w-0 flex-1">
                        <span className="block break-words text-sm font-medium">{item.jobId.title}</span>
                        <span className="block break-words text-xs text-muted">{item.jobId.company}</span>
                      </span>
                      {item.followUpDate && <span className="shrink-0 text-xs text-muted">{formatDate(item.followUpDate)}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>

      <MobileActionBar>
        <Button className="w-full" onClick={addJob}>
          <Plus size={16} aria-hidden="true" />
          Add job
        </Button>
      </MobileActionBar>
    </div>
  );
}
