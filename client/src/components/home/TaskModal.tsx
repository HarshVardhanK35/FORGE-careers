import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowLeft, BookOpen, Check, ChevronRight, Layers } from "lucide-react";
import Button from "../ui/Button";
import Input from "../ui/Input";
import LoadError from "../ui/LoadError";
import Modal from "../ui/Modal";
import SelectMenu from "../ui/SelectMenu";
import { LoadingText } from "../ui/Spinner";
import { api, errorMessage } from "../../lib/api";
import { TASK_ACTIONS, TASK_CATEGORIES, TASK_SECTIONS } from "../../lib/today";
import type { DailyTask, TaskCategory } from "../../lib/today";
import type { Roadmap } from "../../lib/types";

interface PickedTask { id: string; title: string; context: string }

export default function TaskModal({ date, task, onSaved, onClose }: {
  date: string;
  task: DailyTask | null;
  onSaved: () => void;
  onClose: () => void;
}) {
  const [custom, setCustom] = useState(!!task);
  const [title, setTitle] = useState(task?.title ?? "");
  const [category, setCategory] = useState<TaskCategory>(task?.category ?? "Required skills");
  const [section, setSection] = useState("required");
  const [search, setSearch] = useState("");
  const [skillId, setSkillId] = useState<string | null>(null);
  const [picked, setPicked] = useState<PickedTask | null>(null);
  const [action, setAction] = useState<typeof TASK_ACTIONS[number]>("Learn");
  const roadmap = useQuery({
    queryKey: ["roadmap"],
    queryFn: () => api.get<Roadmap>("/roadmap"),
    enabled: !custom,
  });
  const group = TASK_SECTIONS.find((item) => item.value === section)!;
  const skill = roadmap.data?.skills.find((item) => item.id === skillId);
  const term = search.trim().toLowerCase();
  const skills = roadmap.data?.skills.filter((item) => item.tier === section &&
    (!term || item.name.toLowerCase().includes(term) || item.topics.some((topic) => topic.title.toLowerCase().includes(term)))) ?? [];
  const projects = roadmap.data?.projects.filter((item) => item.group === section && (!term || item.name.toLowerCase().includes(term))) ?? [];
  const topics = skill?.topics.filter((topic) => !term || skill.name.toLowerCase().includes(term) || topic.title.toLowerCase().includes(term)) ?? [];
  const finalTitle = custom ? title.trim() : picked ? `${action}: ${picked.title}` : "";
  const finalCategory = custom ? category : group.category;
  const save = useMutation({
    mutationFn: () => {
      const body = { title: finalTitle, category: finalCategory };
      return task ? api.patch(`/today/${task._id}`, body) : api.post("/today", { ...body, date });
    },
    onSuccess: onSaved,
  });
  function changeSection(value: string) {
    setSection(value);
    setSkillId(null);
    setPicked(null);
    setSearch("");
    save.reset();
  }
  const rowClass = "flex w-full items-center gap-3 rounded-lg border p-3 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-accent";
  const rowTone = (selected: boolean) => selected ? "border-accent bg-accent/10" : "border-line bg-canvas hover:border-muted";

  return (
    <Modal large title={task ? "Edit task" : "Add task"} onClose={() => { if (!save.isPending) onClose(); }}>
      <form className="flex flex-col gap-4" onSubmit={(event) => { event.preventDefault(); if (finalTitle && !save.isPending) save.mutate(); }}>
        <div role="group" aria-label="Task source" className="flex gap-2 rounded-lg bg-canvas p-1">
          {[{ label: "From Skills page", value: false }, { label: "Custom task", value: true }].map((mode) => (
            <button key={mode.label} type="button" aria-pressed={custom === mode.value} disabled={save.isPending} onClick={() => { setCustom(mode.value); save.reset(); }} className={`flex-1 rounded-md px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-accent ${custom === mode.value ? "bg-panel text-fg shadow-sm" : "text-muted hover:text-fg"}`}>{mode.label}</button>
          ))}
        </div>

        {custom ? <>
          <Input label="Task" value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={120} counter={`${title.length}/120`} />
          <SelectMenu label="Section" value={category} options={TASK_CATEGORIES.map((label) => ({ value: label, label }))} onChange={(value) => setCategory(value as TaskCategory)} />
        </> : <>
          <p className="text-sm text-muted">Pick a skill, a topic or a practice section for your day.</p>
          <SelectMenu label="Section" value={section} options={TASK_SECTIONS} onChange={changeSection} />
          <Input label="Search skills and topics" type="search" placeholder="Search by name..." maxLength={100} value={search} onChange={(event) => setSearch(event.target.value)} />
          {roadmap.isPending && <LoadingText>Loading Skills page...</LoadingText>}
          {roadmap.isError && <LoadError message="The skills could not be loaded." onRetry={() => roadmap.refetch()} />}
          {roadmap.data && <div className="flex flex-col gap-2">
            {skill ? <>
              <button type="button" onClick={() => { setSkillId(null); setPicked(null); }} className="flex items-center gap-2 self-start rounded py-1 text-sm text-accent focus-visible:outline-2 focus-visible:outline-accent"><ArrowLeft size={14} aria-hidden="true" />All {group.label.toLowerCase()}</button>
              <h3 className="text-sm font-semibold">{skill.name}</h3>
              <div role="group" aria-label={`Choose from ${skill.name}`} className="flex max-h-60 flex-col gap-2 overflow-y-auto pr-1">
                <button type="button" aria-pressed={picked?.id === skill.id} onClick={() => setPicked({ id: skill.id, title: skill.name, context: group.label })} className={`${rowClass} ${rowTone(picked?.id === skill.id)}`}>
                  <Layers size={16} aria-hidden="true" className="shrink-0 text-accent" />
                  <span className="min-w-0 flex-1">Whole skill: {skill.name}</span>
                  {picked?.id === skill.id && <Check size={16} aria-hidden="true" className="shrink-0 text-accent" />}
                </button>
                {topics.map((topic) => <button key={topic.id} type="button" aria-pressed={picked?.id === topic.id} onClick={() => setPicked({ id: topic.id, title: topic.title, context: skill.name })} className={`${rowClass} ${rowTone(picked?.id === topic.id)}`}>
                  <BookOpen size={16} aria-hidden="true" className="shrink-0 text-muted" />
                  <span className="min-w-0 flex-1"><span className="block break-words">{topic.title}</span><span className="mt-0.5 block text-xs text-muted">{topic.category}</span></span>
                  {picked?.id === topic.id && <Check size={16} aria-hidden="true" className="shrink-0 text-accent" />}
                </button>)}
                {topics.length === 0 && <p className="py-2 text-xs text-muted">{term ? "No matching topics." : "Topics have not been added to this skill yet."}</p>}
              </div>
            </> : <div role="group" aria-label="Skills and practice sections" className="flex max-h-60 flex-col gap-2 overflow-y-auto pr-1">
              {skills.map((item) => <button key={item.id} type="button" onClick={() => { setSkillId(item.id); setPicked(null); }} className={`${rowClass} ${rowTone(false)}`}>
                <BookOpen size={16} aria-hidden="true" className="shrink-0 text-accent" />
                <span className="min-w-0 flex-1"><span className="block font-medium">{item.name}</span><span className="mt-0.5 block text-xs text-muted">{item.topics.length} topics</span></span>
                <ChevronRight size={16} aria-hidden="true" className="shrink-0 text-muted" />
              </button>)}
              {projects.map((item) => <button key={item.id} type="button" aria-pressed={picked?.id === item.id} onClick={() => setPicked({ id: item.id, title: item.name, context: group.label })} className={`${rowClass} ${rowTone(picked?.id === item.id)}`}>
                <Layers size={16} aria-hidden="true" className="shrink-0 text-accent" />
                <span className="min-w-0 flex-1 break-words">{item.name}</span>
                {picked?.id === item.id && <Check size={16} aria-hidden="true" className="shrink-0 text-accent" />}
              </button>)}
              {skills.length + projects.length === 0 && <p className="rounded-lg border border-dashed border-line px-3 py-5 text-center text-sm text-muted">{term ? "Nothing matches your search." : "Nothing has been added to this section yet."}</p>}
            </div>}
          </div>}
          {picked && <div className="flex flex-col gap-3 rounded-lg border border-accent/30 bg-accent/5 p-3">
            <div><p className="text-xs text-muted">{picked.context}</p><p className="mt-1 break-words text-sm font-medium">{picked.title}</p></div>
            <div role="group" aria-label="Task activity" className="flex flex-wrap gap-2">
              {TASK_ACTIONS.map((item) => <button key={item} type="button" aria-pressed={action === item} onClick={() => setAction(item)} className={`rounded-lg border px-3 py-1.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-accent ${action === item ? "border-accent bg-accent/15 text-accent" : "border-line text-muted hover:text-fg"}`}>{item}</button>)}
            </div>
          </div>}
        </>}

        {save.isError && <p role="alert" className="text-sm text-bad">{errorMessage(save.error)}</p>}
        <div className="sticky -bottom-3 -mx-4 -mb-3 flex items-center justify-end gap-2 border-t border-line bg-panel px-4 py-3 md:-mx-5 md:-mb-4 md:px-5">
          <Button variant="secondary" disabled={save.isPending} onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={save.isPending} disabled={!finalTitle || finalTitle.length > 120}>{task ? "Save task" : "Add to day"}</Button>
        </div>
      </form>
    </Modal>
  );
}
