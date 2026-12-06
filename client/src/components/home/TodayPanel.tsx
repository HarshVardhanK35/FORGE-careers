import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { UseQueryResult } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Pencil, Plus, Trash2 } from "lucide-react";
import Button from "../ui/Button";
import ConfirmModal from "../ui/ConfirmModal";
import LoadError from "../ui/LoadError";
import { LoadingText } from "../ui/Spinner";
import TaskModal from "./TaskModal";
import { useToast } from "../../context/ToastContext";
import { api, errorMessage } from "../../lib/api";
import { nextDay, TASK_CATEGORIES } from "../../lib/today";
import type { DailyTask, DayChecklist } from "../../lib/today";
import { usePanelRows } from "../../hooks/usePanelRows";
import PanelPager from "./PanelPager";
import { paginate } from "../../lib/pagination";

export default function TodayPanel({ date, today, onDateChange, checklist }: {
  date: string;
  today: string;
  onDateChange: (date: string) => void;
  checklist: UseQueryResult<DayChecklist>;
}) {
  const [editor, setEditor] = useState<{ date: string; task: DailyTask | null } | null>(null);
  const [deleting, setDeleting] = useState<DailyTask | null>(null);
  const [pagination, setPagination] = useState({ date, page: 0 });
  const { rows, setElement } = usePanelRows(92, 4);
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["applications", "today"] });
  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: { done?: boolean; date?: string } }) => api.patch(`/today/${id}`, body),
    onSuccess: (_answer, variables) => {
      void refresh();
      if (variables.body.date) showToast(variables.body.date === (checklist.data?.today ?? today) ? "Moved to today" : "Moved to tomorrow");
    },
    onError: (error) => showToast(errorMessage(error), "error"),
  });
  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/today/${id}`),
    onSuccess: () => { setDeleting(null); void refresh(); },
  });
  const data = checklist.data;
  const tasks = [...(data?.tasks ?? [])].sort((a, b) => TASK_CATEGORIES.indexOf(a.category) - TASK_CATEGORIES.indexOf(b.category));
  const done = tasks.filter((task) => task.done).length + (data?.applications.done ? 1 : 0);
  const { pages, page, entries } = paginate(tasks, rows, pagination.date === date ? pagination.page : 0);
  const dayTitle = date === today ? "Today" : new Date(`${date}T00:00:00+05:30`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
  const canAdd = date >= today && date <= nextDay(today);

  return (
    <section aria-label={dayTitle} className="flex min-h-0 min-w-0 flex-col gap-3 rounded-xl border border-line bg-panel p-4 lg:h-full lg:gap-2 lg:p-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 className="order-1 text-xs font-semibold uppercase tracking-wide text-muted">Tasks</h2>
        <div className="order-3 flex w-full items-center justify-between gap-1 rounded-lg bg-canvas p-1 sm:order-2 sm:w-auto sm:justify-start sm:bg-transparent sm:p-0">
          <Button size="sm" variant="secondary" aria-label="Previous day" disabled={date <= nextDay(today, -2)} onClick={() => onDateChange(nextDay(date, -1))}><ChevronLeft size={16} /></Button>
          <div className="flex flex-wrap items-center justify-center gap-1">
            <span aria-label="Checklist date (India time)" aria-live="polite" className="px-2 py-1.5 text-xs tabular-nums text-fg">{new Date(`${date}T00:00:00+05:30`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" })}</span>
          </div>
          <Button size="sm" variant="secondary" aria-label="Next day" disabled={date >= nextDay(today)} onClick={() => onDateChange(nextDay(date))}><ChevronRight size={16} /></Button>
        </div>
        <div className="order-2 ml-auto flex items-center gap-2 sm:order-3 sm:gap-3">
          {data && <span aria-live="polite" className="text-xs text-muted">{done} of {tasks.length + 1} done</span>}
          {canAdd && <Button size="sm" variant="secondary" onClick={() => setEditor({ date, task: null })}><Plus size={14} aria-hidden="true" />Add task</Button>}
        </div>
      </div>
      <div className="shrink-0 border-t border-line" />
      <p className="text-xs text-muted"><span className="sm:hidden">Two days ago to tomorrow · India time. Older tasks auto-delete.</span><span className="hidden sm:inline">Only two days ago, yesterday, today and tomorrow are available (India time). Older tasks are automatically deleted.</span></p>
      <div ref={setElement} className="min-h-0 lg:flex-1">
      {checklist.isPending && <LoadingText>Loading your checklist...</LoadingText>}
      {checklist.isError && <LoadError message="The checklist could not be loaded." onRetry={() => checklist.refetch()} />}
      {data && <>
        <ul className="flex flex-col gap-2">
          {entries.map((task) => (
            <li key={task._id} className="flex min-h-21 shrink-0 items-center gap-3 rounded-lg border border-line bg-canvas p-3 sm:gap-4 lg:h-21 lg:px-4 lg:py-2">
              <input type="checkbox" aria-label={`Complete task: ${task.title}`} checked={task.done} disabled={update.isPending} onChange={(event) => update.mutate({ id: task._id, body: { done: event.target.checked } })} className="h-4 w-4 shrink-0 accent-accent" />
              <div className="min-w-0 flex-1">
                <p title={task.title} className={`line-clamp-2 break-words text-sm ${task.done ? "text-muted line-through" : "font-medium"}`}>{task.title}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
                  <span className="truncate text-muted">{task.category}</span>
                  {!task.done && task.date <= data.today && <button type="button" disabled={update.isPending} onClick={() => update.mutate({ id: task._id, body: { date: task.date < data.today ? data.today : nextDay(data.today) } })} className="rounded text-accent focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50">{task.date < data.today ? "Move to today" : "Move to tomorrow"}</button>}
                </div>
              </div>
              <div className="flex shrink-0 gap-1">
                <Button size="sm" variant="ghost" aria-label={`Edit task: ${task.title}`} onClick={() => setEditor({ date, task })}><Pencil size={14} /></Button>
                <Button size="sm" variant="ghost" aria-label={`Delete task: ${task.title}`} onClick={() => { remove.reset(); setDeleting(task); }}><Trash2 size={14} /></Button>
              </div>
            </li>
          ))}
        </ul>
        {tasks.length === 0 && <div className="flex h-full min-h-28 flex-col items-center justify-center gap-2 rounded-lg px-3 py-4 text-center sm:border sm:border-dashed sm:border-line">
          <p className="text-sm font-medium">{canAdd ? `Choose your focus for ${date === today ? "today" : "this day"}` : "No tasks for this day"}</p>
          {canAdd ? <><p className="text-xs text-muted"><span className="sm:hidden">Use Add task to pick a skill or practice topic.</span><span className="hidden sm:inline">Add your first study task. Start with Required skills.</span></p><div className="hidden sm:block"><Button size="sm" variant="secondary" onClick={() => setEditor({ date, task: null })}>Choose a task</Button></div></>
            : <p className="text-xs text-muted">New tasks can only be added for today or tomorrow.</p>}
        </div>}
      </>}
      </div>
      {tasks.length > 0 && <PanelPager page={page} pages={pages} onChange={(next) => setPagination({ date, page: next })} label="Tasks" />}
      {editor && (editor.task || (editor.date >= today && editor.date <= nextDay(today))) && <TaskModal date={editor.date} task={editor.task} onClose={() => setEditor(null)} onSaved={() => { setEditor(null); void refresh(); }} />}
      {deleting && <ConfirmModal title="Delete task?" message={`Remove "${deleting.title}" from ${deleting.date}?`} confirmLabel="Delete" tone="danger" busy={remove.isPending} error={remove.isError ? errorMessage(remove.error) : ""} onClose={() => { if (!remove.isPending) setDeleting(null); }} onConfirm={() => remove.mutate(deleting._id)} />}
    </section>
  );
}
