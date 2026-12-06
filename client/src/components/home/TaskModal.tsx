import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowLeft, BookOpen, Check, ChevronRight, Layers } from "lucide-react";
import Button from "../ui/Button";
import SearchField from "../ui/SearchField";
import LoadError from "../ui/LoadError";
import Modal from "../ui/Modal";
import SelectMenu from "../ui/SelectMenu";
import { LoadingText } from "../ui/Spinner";
import { api, errorMessage } from "../../lib/api";
import { TASK_ACTIONS, TASK_SECTIONS } from "../../lib/today";
import type { DailyTask, TaskCategory } from "../../lib/today";
import type { Roadmap } from "../../lib/types";

interface PickedTask { id: string; title: string; category: TaskCategory }

export default function TaskModal({ date, task, onSaved, onClose }: {
  date: string;
  task: DailyTask | null;
  onSaved: () => void;
  onClose: () => void;
}) {
  const existingAction = TASK_ACTIONS.find((item) => task?.title.startsWith(`${item}: `));
  const [section, setSection] = useState(TASK_SECTIONS.find((item) => item.category === task?.category)?.value ?? "required");
  const [search, setSearch] = useState("");
  const [skillId, setSkillId] = useState<string | null>(null);
  // Preserve previously saved tasks when editing, including older free-text tasks.
  const [picked, setPicked] = useState<PickedTask | null>(task ? {
    id: task._id, title: existingAction ? task.title.slice(existingAction.length + 2) : task.title,
    category: task.category,
  } : null);
  const [action, setAction] = useState<typeof TASK_ACTIONS[number]>(existingAction ?? "Learn");
  const roadmap = useQuery({ queryKey: ["roadmap"], queryFn: () => api.get<Roadmap>("/roadmap") });
  const group = TASK_SECTIONS.find((item) => item.value === section)!;
  const skill = roadmap.data?.skills.find((item) => item.id === skillId);
  const term = search.trim().toLowerCase();
  const skills = roadmap.data?.skills.filter((item) => item.tier === section &&
    (!term || item.name.toLowerCase().includes(term) || item.topics.some((topic) => topic.title.toLowerCase().includes(term)))) ?? [];
  const projects = roadmap.data?.projects.filter((item) => item.group === section && (!term || item.name.toLowerCase().includes(term))) ?? [];
  const topics = skill?.topics.filter((topic) => !term || skill.name.toLowerCase().includes(term) || topic.title.toLowerCase().includes(term)) ?? [];
  const finalTitle = picked ? `${action}: ${picked.title}` : "";
  const save = useMutation({
    mutationFn: () => {
      const body = { title: finalTitle, category: picked!.category };
      return task ? api.patch(`/today/${task._id}`, body) : api.post("/today", { ...body, date });
    },
    onSuccess: onSaved,
  });
  function changeSection(value: string) {
    setSection(value); setSkillId(null); setSearch(""); save.reset();
  }
  function select(id: string, title: string) {
    setPicked({ id, title, category: group.category }); save.reset();
  }
  const rowClass = "flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-accent";
  const rowTone = (selected: boolean) => selected ? "bg-accent/10 text-accent" : "text-fg hover:bg-panel";

  return (
    <Modal large title={task ? "Edit task" : "Add task"} bodyClassName="flex min-h-0 flex-col overflow-hidden! sm:block sm:overflow-y-auto!" onClose={() => { if (!save.isPending) onClose(); }}>
      <form className="flex h-[min(76dvh,620px)] min-h-0 flex-col gap-3 sm:h-auto" onSubmit={(event) => { event.preventDefault(); if (finalTitle && finalTitle.length <= 120 && !save.isPending) save.mutate(); }}>
        <div className="grid shrink-0 grid-cols-1 items-end gap-2 sm:grid-cols-2 sm:gap-3">
          <SearchField label="Search skills and topics" showLabel labelClassName="sr-only sm:not-sr-only" placeholder="Find your next focus…" maxLength={100} value={search} onChange={setSearch} className="h-9.5" />
          <div className="min-w-0"><SelectMenu label="Section" labelClassName="sr-only sm:not-sr-only" value={section} options={TASK_SECTIONS} onChange={changeSection} /></div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-line sm:block sm:flex-none">
          <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-canvas sm:h-[min(42dvh,360px)]">
            <div className="flex shrink-0 items-center gap-2 border-b border-line px-3 py-2.5">
              {skill && <button type="button" aria-label="Back to skills" onClick={() => setSkillId(null)} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-accent transition-colors hover:bg-accent/15 hover:text-fg hover:ring-1 hover:ring-accent/30 focus-visible:outline-2 focus-visible:outline-accent"><ArrowLeft size={16} aria-hidden="true" /></button>}
              <h3 className="min-w-0 truncate text-xs font-semibold" title={skill?.name ?? group.label}>{skill?.name ?? group.label}</h3>
              <span className="ml-auto hidden shrink-0 text-xs text-muted sm:inline">{skill ? "Choose a topic" : "Choose your focus"}</span>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5" role="group" aria-label={skill ? `Choose from ${skill.name}` : "Skills and practice sections"}>
              {roadmap.isPending && <LoadingText>Loading skills…</LoadingText>}
              {roadmap.isError && <LoadError message="The skills could not be loaded." onRetry={() => roadmap.refetch()} />}
              {roadmap.data && (skill ? <>
                <button type="button" aria-pressed={picked?.id === skill.id} onClick={() => select(skill.id, skill.name)} className={`${rowClass} ${rowTone(picked?.id === skill.id)}`}>
                  <Layers size={16} aria-hidden="true" className="shrink-0 text-accent" /><span className="min-w-0 flex-1 break-words">Whole skill: {skill.name}</span>
                  {picked?.id === skill.id && <Check size={16} aria-hidden="true" className="shrink-0" />}
                </button>
                <div className="my-1 border-t border-line" />
                {topics.map((topic) => <button key={topic.id} type="button" aria-pressed={picked?.id === topic.id} onClick={() => select(topic.id, topic.title)} className={`${rowClass} ${rowTone(picked?.id === topic.id)}`}>
                  <span className="min-w-0 flex-1 break-words">{topic.title}</span>
                  {picked?.id === topic.id && <Check size={16} aria-hidden="true" className="shrink-0" />}
                </button>)}
                {topics.length === 0 && <p className="px-3 py-5 text-xs text-muted">{term ? "No matching topics." : "Topics have not been added yet. You can select the whole skill."}</p>}
              </> : <>
                {skills.map((item) => <button key={item.id} type="button" onClick={() => setSkillId(item.id)} className={`${rowClass} ${rowTone(false)}`}>
                  <BookOpen size={16} aria-hidden="true" className="shrink-0 text-accent" />
                  <span className="min-w-0 flex-1 break-words font-medium">{item.name}</span>
                  <span className="shrink-0 text-xs text-muted">{item.topics.length}</span><ChevronRight size={14} aria-hidden="true" className="shrink-0 text-muted" />
                </button>)}
                {projects.map((item) => <button key={item.id} type="button" aria-pressed={picked?.id === item.id} onClick={() => select(item.id, item.name)} className={`${rowClass} ${rowTone(picked?.id === item.id)}`}>
                  <Layers size={16} aria-hidden="true" className="shrink-0 text-accent" /><span className="min-w-0 flex-1 break-words">{item.name}</span>
                  {picked?.id === item.id && <Check size={16} aria-hidden="true" className="shrink-0" />}
                </button>)}
                {skills.length + projects.length === 0 && <p className="px-3 py-8 text-center text-sm text-muted">{term ? "Nothing matches your search in this section." : "Nothing has been added to this section yet."}</p>}
              </>)}
            </div>
          </div>
        </div>
        <div className="-mx-4 -mb-3 flex shrink-0 flex-col gap-3 border-t border-line bg-panel px-4 py-3 sm:sticky sm:-bottom-3 md:-mx-5 md:-mb-4 md:px-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div role="group" aria-label="Task activity" className="grid grid-cols-3 gap-1 rounded-lg border border-line p-1 sm:flex">
              {TASK_ACTIONS.map((item) => <button key={item} type="button" aria-pressed={action === item} onClick={() => setAction(item)} className={`rounded-md px-2 py-1.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-accent ${action === item ? "bg-accent/15 text-accent" : "text-muted hover:text-fg"}`}>{item}</button>)}
            </div>
            <div className="flex justify-between gap-2 sm:ml-auto"><Button variant="secondary" disabled={save.isPending} onClick={onClose}>Cancel</Button><Button type="submit" loading={save.isPending} disabled={!finalTitle || finalTitle.length > 120}>{task ? "Save task" : "Add to day"}</Button></div>
          </div>
          {finalTitle.length > 120 && <p role="alert" className="text-xs text-bad">This title is too long. Choose a shorter topic or the whole skill.</p>}
          {save.isError && <p role="alert" className="text-sm text-bad">{errorMessage(save.error)}</p>}
        </div>
      </form>
    </Modal>
  );
}
