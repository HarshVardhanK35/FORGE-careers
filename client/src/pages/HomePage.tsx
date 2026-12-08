import { useState } from "react";
import { flushSync } from "react-dom";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";

import ApplicationsPanel from "../components/home/ApplicationsPanel";
import TodayPanel from "../components/home/TodayPanel";
import WorkTimePanel from "../components/home/WorkTimePanel";
import InactivityPermissionModal from "../components/home/InactivityPermissionModal";
import AddJobModal from "../components/jobs/AddJobModal";
import FollowUpsPanel from "../components/home/FollowUpsPanel";
import RecentApplicationsPanel from "../components/home/RecentApplicationsPanel";
import Button from "../components/ui/Button";
import MobileActionBar from "../components/ui/MobileActionBar";
import { HeaderAction, usePageTitle } from "../context/PageHeaderContext";
import { useWorkTime } from "../context/WorkTimeContext";
import { api } from "../lib/api";
import { istDateKey } from "../lib/dates";
import type { ApplicationStats, FollowUp } from "../lib/types";
import { applicationsQuery } from "../lib/queries";
import { useNow } from "../hooks/useNow";
import type { DayChecklist } from "../lib/today";
import { nextDay } from "../lib/today";

// The Home page: today's tasks, application progress, follow-ups and the latest three applications.
export default function HomePage() {
  usePageTitle("Home");
  const [adding, setAdding] = useState(false); // the Add job modal is open
  const { detection, config, enable } = useWorkTime();
  const [permissionDismissed, setPermissionDismissed] = useState(false);
  const [permissionOpen, setPermissionOpen] = useState(false);
  const permissionNeeded = detection === "permission" || detection === "error";
  const showPermission = !!config && permissionNeeded && (permissionOpen || (detection === "permission" && !permissionDismissed));

  function closePermission() {
    // Close before invoking the native prompt, without losing the button's user activation.
    flushSync(() => {
      setPermissionDismissed(true);
      setPermissionOpen(false);
    });
  }

  function denyPermission() {
    closePermission();
    document.querySelector<HTMLButtonElement>("[data-enable-inactivity]")?.focus();
  }

  function allowPermission() {
    closePermission();
    void enable();
  }

  const stats = useQuery({
    queryKey: ["applications", "stats"],
    queryFn: () => api.get<ApplicationStats>("/applications/stats"),
  });

  const followUps = useQuery({
    queryKey: ["applications", "follow-ups"],
    queryFn: () => api.get<FollowUp[]>("/applications/follow-ups"),
  });

  // the same cached list as the Tracker page; only the newest three are shown here
  const recent = useQuery(applicationsQuery("all"));

  const now = useNow();
  const today = istDateKey(new Date(now).toISOString());
  // A null selection follows India midnight; choosing an older date keeps that day open.
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const earliest = nextDay(today, -2), latest = nextDay(today);
  const date = selectedDate && selectedDate >= earliest && selectedDate <= latest ? selectedDate : today;
  const checklist = useQuery({
    queryKey: ["applications", "today", date],
    queryFn: () => api.get<DayChecklist>(`/today?date=${date}`),
    refetchInterval: 30_000,
  });
  const addJob = () => setAdding(true);

  return (
    <div data-home-dashboard className="flex min-h-full flex-col gap-4 lg:h-full lg:min-h-0 lg:gap-3">
      <HeaderAction>
        <div className="hidden md:block">
          <Button size="sm" onClick={addJob}>
            <Plus size={16} aria-hidden="true" />
            Add job
          </Button>
        </div>
      </HeaderAction>
      {adding && !showPermission && <AddJobModal onClose={() => setAdding(false)} />}

      <div className="flex flex-col items-start gap-0.15">
          <h2 aria-label="FORGE Careers" className="flex items-baseline gap-1.5">
            <abbr aria-hidden="true" title="Future Opportunity & Readiness Growth Engine" className="text-xl font-semibold tracking-tight text-fg no-underline">F.O.R.G.E</abbr>
            <span aria-hidden="true" className="text-xs font-normal text-muted sm:text-sm">Careers</span>
          </h2>
          <p className="max-w-lg text-[11px] leading-relaxed tracking-wide text-muted/80 sm:text-xs">
            <span className="font-medium text-muted">F</span>uture <span className="font-medium text-muted">O</span>pportunity &amp; <span className="font-medium text-muted">R</span>eadiness <span className="font-medium text-muted">G</span>rowth <span className="font-medium text-muted">E</span>ngine
          </p>
      </div>

      <div className="grid min-h-0 flex-1 gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] lg:grid-rows-[minmax(0,1fr)_152px]">
        <div className="order-1 min-h-0 min-w-0 lg:col-start-1 lg:row-start-1">
          <TodayPanel date={date} today={today} checklist={checklist} onDateChange={(day) => setSelectedDate(day === today ? null : day)} />
        </div>
        <div className="order-4 min-h-0 min-w-0 lg:col-start-1 lg:row-start-2">
          <RecentApplicationsPanel query={recent} />
        </div>
        <div className="contents lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:grid lg:min-h-0 lg:grid-rows-[auto_auto_minmax(0,1fr)] lg:gap-3">
          <div className="order-3 min-w-0 lg:order-1"><ApplicationsPanel checklist={checklist} stats={stats} /></div>
          <div className="order-2 min-w-0 lg:order-2"><WorkTimePanel today={today} onEnableDetection={() => setPermissionOpen(true)} /></div>
          <div className="order-5 min-h-0 min-w-0 lg:order-3"><FollowUpsPanel query={followUps} /></div>
        </div>
      </div>
      <MobileActionBar>
        <Button className="w-full" onClick={addJob}>
          <Plus size={16} aria-hidden="true" />
          Add job
        </Button>
      </MobileActionBar>
      {showPermission && <InactivityPermissionModal onAllow={allowPermission} onClose={denyPermission} />}
    </div>
  );
}
