import { useState } from "react";
import { BookOpen, Check, Copy, Link as LinkIcon, Pencil, Plus, StickyNote } from "lucide-react";

import Button from "../ui/Button";
import InfoTip from "../ui/InfoTip";
import Input from "../ui/Input";
import LearnModal from "./LearnModal";
import { useToast } from "../../context/ToastContext";
import { useIsDesktop } from "../../hooks/useIsDesktop";
import { errorMessage } from "../../lib/api";
import type { RoadmapTopic } from "../../lib/types";
import { estimateDetails, estimateTotal } from "../../lib/estimates";

const RESOURCE_MAX = 300;

interface TopicRowProps {
  topic: RoadmapTopic;
  locked: boolean; // the skill is locked: no tick and no resource
  onTick: (done: boolean) => void;
  onSaveResource: (text: string) => Promise<void>;
}

const isLink = (text: string) => /^https?:\/\//.test(text);

// One topic: a tick, its title, and a field for the resource he finds himself (a link or a short note).
export default function TopicRow({ topic, locked, onTick, onSaveResource }: TopicRowProps) {
  const desktop = useIsDesktop();
  const [learning, setLearning] = useState(false);
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  // copy his own note or link (the text of the field), so it can be pasted anywhere
  async function copyResource() {
    try {
      await navigator.clipboard.writeText(topic.resource);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      showToast("The text could not be copied.", "error");
    }
  }

  function startEdit() {
    setValue(topic.resource);
    setError("");
    setEditing(true);
  }

  async function save() {
    if (value.length > RESOURCE_MAX) {
      setError(`Keep it under ${RESOURCE_MAX} characters.`);
      return;
    }
    setSaving(true);
    try {
      await onSaveResource(value);
      setEditing(false);
    } catch (problem) {
      setError(errorMessage(problem));
    } finally {
      setSaving(false);
    }
  }

  return (
    <li className="flex flex-wrap items-center gap-x-2 gap-y-1 py-2 pl-1.5 pr-3">
      <button
        type="button"
        role="checkbox"
        aria-checked={topic.done}
        aria-label={`${topic.title}, ${topic.done ? "complete" : "not complete"}`}
        disabled={locked}
        onClick={() => onTick(!topic.done)}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-accent disabled:cursor-not-allowed"
      >
        <span
          className={`flex h-5 w-5 items-center justify-center rounded-md border-[1.5px] ${
            topic.done ? "border-ok bg-ok text-canvas" : locked ? "border-line" : "border-muted"
          }`}
        >
          {topic.done && <Check size={13} strokeWidth={3} aria-hidden="true" />}
        </span>
      </button>

      {/* The title sits beside the tick; its estimate and optional priority label share one muted row. */}
      <div className={`flex min-h-8 min-w-0 flex-1 flex-col justify-center gap-1 text-sm md:flex-[1_1_200px] md:flex-row md:flex-wrap md:items-center md:justify-start md:gap-x-2 ${locked ? "text-muted" : ""}`}>
        <span>{topic.title}</span>
        <span className="flex basis-full flex-wrap items-center gap-1.5 text-xs text-muted">
          <InfoTip label={`Time estimate for ${topic.title}`} text={estimateDetails(topic.estimate)}>
            About {estimateTotal(topic.estimate)}{topic.estimate.basis === "provisional" ? " · Provisional" : ""}
          </InfoTip>
          {topic.priority === "common" && <>
            <span aria-hidden="true">·</span>
            <InfoTip label="About the Good to know tag" text="Asked less often in interviews. Study it after the other topics.">Good to know</InfoTip>
          </>}
        </span>
      </div>

      {/* the Learn button, at the right of the title (the book alone on a phone) */}
      {topic.hasNotes && (
        <button
          type="button"
          aria-label={`Learn: ${topic.title}`}
          title="Learn"
          onClick={() => setLearning(true)}
          className="flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-line px-2 text-xs font-medium text-accent hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-accent md:px-2.5"
        >
          <BookOpen size={15} aria-hidden="true" />
          <span className="hidden md:inline">Learn</span>
        </button>
      )}

      <div className="min-w-0 basis-full md:flex-[1_1_260px] md:basis-0">
        {editing ? (
          <div
            className="flex flex-col gap-2 py-1"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.stopPropagation();
                setEditing(false);
              }
            }}
          >
            <Input
              label="Notes"
              autoFocus
              counter={`${value.length} / ${RESOURCE_MAX}`}
              placeholder={desktop ? "Paste a video or document link, or a short note" : "Paste a link or note"}
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
                setError(event.target.value.length > RESOURCE_MAX ? `Keep it under ${RESOURCE_MAX} characters.` : "");
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  save();
                }
              }}
              error={error}
            />
            <div className="flex justify-end gap-2">
              <Button variant="secondary" size="sm" onClick={() => setEditing(false)}>
                Cancel
              </Button>
              <Button size="sm" loading={saving} onClick={save}>
                Save
              </Button>
            </div>
          </div>
        ) : topic.resource ? (
          <div className="flex h-8 min-w-0 items-center gap-1.5 pl-0.5">
            {isLink(topic.resource) ? (
              <LinkIcon size={14} className="shrink-0 text-muted" aria-hidden="true" />
            ) : (
              <StickyNote size={14} className="shrink-0 text-muted" aria-hidden="true" />
            )}
            {isLink(topic.resource) ? (
              <a
                href={topic.resource}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 flex-1 truncate text-xs text-accent hover:underline"
              >
                {topic.resource.replace(/^https?:\/\/(www\.)?/, "")}
              </a>
            ) : (
              <span className="min-w-0 flex-1 truncate text-xs">{topic.resource}</span>
            )}
            <button
              type="button"
              aria-label={`Copy the ${isLink(topic.resource) ? "link" : "note"} of ${topic.title}`}
              title="Copy"
              onClick={copyResource}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-muted/15 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
            >
              {copied ? <Check size={16} className="text-ok" aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            </button>
            {!locked && (
              <button
                type="button"
                aria-label="Edit notes"
                onClick={startEdit}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-muted/15 hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
              >
                <Pencil size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        ) : locked ? (
          <p className="flex h-8 items-center text-xs text-muted">No resource yet</p>
        ) : (
          <button
            type="button"
            aria-label={`Add notes for ${topic.title}`}
            onClick={startEdit}
            className="flex h-8 w-full items-center gap-1.5 rounded-lg border border-dashed border-line px-2.5 text-left text-xs text-muted hover:border-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
          >
            <Plus size={12} aria-hidden="true" />
            Add a link or note
          </button>
        )}
      </div>
      {learning && <LearnModal topicId={topic.id} title={topic.title} onClose={() => setLearning(false)} />}
    </li>
  );
}
