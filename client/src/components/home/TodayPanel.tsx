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

export default function TodayPanel({ date, today, onDateChange, checklist }: {
  date: string;
  today: string;
  onDateChange: (date: string) => void;
  checklist: UseQueryResult<DayChecklist>;
}) {
  const [editor, setEditor] = useState<{ date: string; task: DailyTask | null } | null>(null);
  const [deleting, setDeleting] = useState<DailyTask | null>(null);
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["applications", "today"] });
  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: { done?: boolean; date?: string } }) => api.patch(`/today/${id}`, body),
    onSuccess: (_answer, variables) => {
      void refresh();
      if (variables.body.date) showToast("Moved to tomorrow");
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
  const dayTitle = date === today ? "Today" : new Date(`${date}T00:00:00+05:30`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

  return (
    <section aria-label={dayTitle} className="flex min-w-0 flex-col gap-3 rounded-xl border border-line bg-panel p-4">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-muted">{date === today ? "Today" : "Tasks"}</h2>
        <div className="flex items-center gap-1">
          <Button size="sm" variant="secondary" aria-label="Previous day" onClick={() => onDateChange(nextDay(date, -1))}><ChevronLeft size={16} /></Button>
          <input type="date" aria-label="Checklist date (India time)" value={date} min="2000-01-01" max="2099-12-31" onChange={(event) => { if (/^\d{4}-\d{2}-\d{2}$/.test(event.target.value)) onDateChange(event.target.value); }} className="min-w-0 rounded-lg border border-line bg-canvas px-2 py-1.5 text-xs text-fg focus:outline-accent" />
          <Button size="sm" variant="secondary" aria-label="Next day" onClick={() => onDateChange(nextDay(date))}><ChevronRight size={16} /></Button>
        </div>
        {date !== today && <Button size="sm" variant="ghost" onClick={() => onDateChange(today)}>Today</Button>}
        <div className="ml-auto flex items-center gap-3">
          {data && <span aria-live="polite" className="text-xs text-muted">{done} of {tasks.length + 1} done</span>}
          <Button size="sm" variant="secondary" onClick={() => setEditor({ date, task: null })}><Plus size={14} aria-hidden="true" />Add task</Button>
        </div>
      </div>
      <p className="text-xs text-muted">Unfinished tasks stay on this day. Dates use India time.</p>
      {checklist.isPending && <LoadingText>Loading your checklist...</LoadingText>}
      {checklist.isError && <LoadError message="The checklist could not be loaded." onRetry={() => checklist.refetch()} />}
      {data && <>
        <ul className="flex flex-col gap-2">
          {tasks.map((task) => (
            <li key={task._id} className="flex items-start gap-3 rounded-lg border border-line bg-canvas p-3">
              <input type="checkbox" aria-label={`Complete task: ${task.title}`} checked={task.done} disabled={update.isPending} onChange={(event) => update.mutate({ id: task._id, body: { done: event.target.checked } })} className="mt-1 h-4 w-4 shrink-0 accent-accent" />
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted">{task.category}</p>
                <p className={`break-words text-sm ${task.done ? "text-muted line-through" : "font-medium"}`}>{task.title}</p>
                {!task.done && task.date !== nextDay(data.today) && <button type="button" disabled={update.isPending} onClick={() => update.mutate({ id: task._id, body: { date: nextDay(data.today) } })} className="mt-2 rounded text-xs text-accent focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50">Move to tomorrow</button>}
              </div>
              <div className="flex shrink-0 gap-1">
                <Button size="sm" variant="ghost" aria-label={`Edit task: ${task.title}`} onClick={() => setEditor({ date, task })}><Pencil size={14} /></Button>
                <Button size="sm" variant="ghost" aria-label={`Delete task: ${task.title}`} onClick={() => { remove.reset(); setDeleting(task); }}><Trash2 size={14} /></Button>
              </div>
            </li>
          ))}
        </ul>
        {tasks.length === 0 && <p className="rounded-lg border border-dashed border-line px-3 py-4 text-sm text-muted">Add your first study task. Start with Required skills.</p>}
      </>}
      {editor && <TaskModal date={editor.date} task={editor.task} onClose={() => setEditor(null)} onSaved={() => { setEditor(null); void refresh(); }} />}
      {deleting && <ConfirmModal title="Delete task?" message={`Remove "${deleting.title}" from ${deleting.date}?`} confirmLabel="Delete" tone="danger" busy={remove.isPending} error={remove.isError ? errorMessage(remove.error) : ""} onClose={() => { if (!remove.isPending) setDeleting(null); }} onConfirm={() => remove.mutate(deleting._id)} />}
    </section>
  );
}
