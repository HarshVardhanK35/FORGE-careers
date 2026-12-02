import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

import AnswerTab from "../components/practice/AnswerTab";
import FrameworkButton from "../components/practice/FrameworkButton";
import ModelTab from "../components/practice/ModelTab";
import TaskTab, { PlanTab } from "../components/practice/TaskTab";
import TimerButton from "../components/practice/TimerButton";
import BackToTop from "../components/ui/BackToTop";
import Button from "../components/ui/Button";
import { LoadingText } from "../components/ui/Spinner";
import { usePageTitle } from "../context/PageHeaderContext";
import { api } from "../lib/api";
import { isTalk, LEVEL_LABELS, PART_NAMES } from "../lib/practice";
import type { PracticeItemDetail, PracticePartList } from "../lib/types";

type TabId = "task" | "plan" | "answer" | "model";

const TABS: { id: TabId; label: string }[] = [
  { id: "task", label: "Task" },
  { id: "plan", label: "Plan" },
  { id: "answer", label: "My answer" },
  { id: "model", label: "Model answer" },
];

// One task: the title and the optional timer, then the four tabs (Task, Plan, My answer, Model answer).
// The key makes a new task start on the Task tab with a fresh timer.
export default function PracticeItemPage() {
  const { itemId = "" } = useParams();
  return <PracticeItemView key={itemId} />;
}

function PracticeItemView() {
  const { partId = "", itemId = "" } = useParams();
  const [tab, setTab] = useState<TabId>("task");

  const item = useQuery({
    queryKey: ["practice-item", itemId],
    queryFn: () => api.get<PracticeItemDetail>(`/practice/items/${itemId}`),
  });

  // the pass mark comes with the list (the same query the list uses, so it is already loaded)
  const list = useQuery({
    queryKey: ["practice-part", partId],
    queryFn: () => api.get<PracticePartList>(`/practice/parts/${partId}`),
  });

  usePageTitle(item.data?.title ?? PART_NAMES[partId] ?? "Practice");

  if (item.isPending) return <LoadingText>Loading the task…</LoadingText>;

  if (item.isError) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-sm text-bad">The task could not be loaded.</p>
        <Button variant="secondary" size="sm" onClick={() => item.refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  const data = item.data;

  return (
    <div className="flex flex-col gap-5 pb-8">
      {/* on a phone the list is a page of its own, so this is the way back */}
      <Link to={`/skills/practice/${partId}`} className="inline-flex w-fit items-center gap-1.5 text-xs text-accent hover:underline md:hidden">
        <ArrowLeft size={14} aria-hidden="true" />
        {PART_NAMES[partId] ?? "Back"}
      </Link>

      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="flex items-center gap-2 break-words text-lg font-semibold">
            {data.title}
            {data.progress.passed && <CheckCircle2 size={18} className="shrink-0 text-ok" aria-label="Done" />}
          </h2>
          {!isTalk(data.partId) && <p className="text-xs text-muted">{LEVEL_LABELS[data.level]}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {list.data?.hint && <FrameworkButton hint={list.data.hint} />}
          <TimerButton key={data.id} />
        </div>
      </header>

      <div role="tablist" aria-label="Task sections" className="flex gap-1 overflow-x-auto overflow-y-hidden border-b border-line">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            onClick={() => setTab(id)}
            className={`-mb-px shrink-0 whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-accent ${
              tab === id ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === "task" && <TaskTab item={data} />}
        {tab === "plan" && <PlanTab item={data} />}
        {tab === "answer" && <AnswerTab key={data.id} item={data} passPercent={list.data?.passPercent ?? 85} />}
        {tab === "model" && <ModelTab key={data.id} item={data} />}
      </div>
      <BackToTop />
    </div>
  );
}
