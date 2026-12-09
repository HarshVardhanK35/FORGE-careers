import { useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Lock } from "lucide-react";

import LevelCard from "./LevelCard";
import CodeReviewModal from "./CodeReviewModal";
import TopicRow from "./TopicRow";
import Button from "../ui/Button";
import type { RoadmapSkill, RoadmapTopic } from "../../lib/types";
import { estimateTotal, formatEstimateRange } from "../../lib/estimates";
import { CODE_REVIEW_LEVELS } from "../../lib/codeReview";
import type { CodeReviewDifficulty } from "../../lib/codeReview";

// the topics of one category, in order (the topic list is already in learning order)
interface TopicGroup {
  name: string;
  topics: RoadmapTopic[];
}

// 3 becomes 03 so a count has two digits, but 0 stays 0
const two = (n: number) => (n === 0 ? "0" : String(n).padStart(2, "0"));

function groupByCategory(topics: RoadmapTopic[]): TopicGroup[] {
  const groups: TopicGroup[] = [];
  topics.forEach((topic) => {
    const last = groups[groups.length - 1];
    if (last && last.name === topic.category) last.topics.push(topic);
    else groups.push({ name: topic.category, topics: [topic] });
  });
  return groups;
}

interface SkillPanelProps {
  skill: RoadmapSkill;
  previousName: string; // the skill before it (named in the lock banner)
  now: number;
  onUnlock: () => void;
  onTick: (topicId: string, done: boolean) => void;
  onSaveResource: (topicId: string, text: string) => Promise<void>;
}

// What opens under a skill row: the lock banner, the topics grouped by category, and the three level cards.
export default function SkillPanel({ skill, previousName, now, onUnlock, onTick, onSaveResource }: SkillPanelProps) {
  // an accordion: one category is open at a time; at first all are closed
  const groups = groupByCategory(skill.topics);
  const [openName, setOpenName] = useState<string | null>(null);
  const [reviewLevel, setReviewLevel] = useState<CodeReviewDifficulty | null>(null);
  const reviewTrigger = useRef<HTMLDivElement>(null);

  const allTicked = skill.topicsTotal > 0 && skill.topicsDone === skill.topicsTotal;
  const testsNote =
    allTicked || !skill.unlocked
      ? "Levels open in order. Passing one opens the next at once."
      : "Tick every topic to open the tests.";

  return (
    <div className="flex flex-col gap-6 border-t border-line bg-canvas px-3 pb-4 pt-3 md:px-5 md:pb-5 md:pt-4">
      {!skill.unlocked && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-panel px-4 py-3">
          <Lock size={20} className="text-muted" aria-hidden="true" />
          <p className="min-w-[220px] flex-1 text-sm">Complete {previousName} to unlock these topics.</p>
          <Button variant="secondary" onClick={onUnlock}>
            Unlock anyway
          </Button>
        </div>
      )}

      <section aria-label="Study time estimate" className="flex flex-col gap-3 rounded-lg border border-line bg-panel p-3">
        <dl className="grid gap-3 sm:grid-cols-3 sm:divide-x sm:divide-line">
          <div className="flex items-center justify-between gap-2 sm:flex-col sm:gap-1">
            <dt className="text-xs text-muted">Learning</dt>
            <dd className="text-sm font-semibold tabular-nums">{formatEstimateRange(skill.estimate.learningMin, skill.estimate.learningMax)}</dd>
          </div>
          <div className="flex items-center justify-between gap-2 sm:flex-col sm:gap-1">
            <dt className="text-xs text-muted">Practice</dt>
            <dd className="text-sm font-semibold tabular-nums">{formatEstimateRange(skill.estimate.practiceMin, skill.estimate.practiceMax)}</dd>
          </div>
          <div className="flex items-center justify-between gap-2 sm:flex-col sm:gap-1">
            <dt className="text-xs text-muted">Total estimate</dt>
            <dd className="text-sm font-semibold tabular-nums">{estimateTotal(skill.estimate)}</dd>
          </div>
        </dl>
        <p className="border-t border-line pt-3 text-center text-xs text-muted">{skill.estimate.basis === "provisional" ? "Provisional budget until the topic list and notes are complete. " : "A first-pass planning range based on the notes and examples. "}{skill.notesOnly ? "Revision and breaks are extra." : "Tests, revision and breaks are extra."}</p>
      </section>

      <section aria-label="Topics" className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline gap-2">
          <h3 className="text-base font-semibold">Topics</h3>
          <small className="text-xs text-muted">{skill.notesOnly ? "basics to intermediate" : "basic to hard"}</small>
          <span className="ml-auto text-xs text-muted">
            {skill.topicsDone} of {skill.topicsTotal} ticked
          </span>
        </div>

        {skill.topics.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line px-4 py-5 text-sm text-muted">
            Topics coming soon.
          </p>
        ) : (
          <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-panel">
            {groups.map((group) => {
              const done = group.topics.filter((topic) => topic.done).length;
              const open = openName === group.name;
              return (
                <div key={group.name}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenName(open ? null : group.name)}
                    className="flex w-full items-center gap-2 bg-canvas/40 px-4 py-2.5 text-left hover:bg-muted/5 focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span className="flex-1 text-xs font-semibold uppercase tracking-wide text-muted">{group.name}</span>
                    {done === group.topics.length && <CheckCircle2 size={14} className="text-ok" aria-hidden="true" />}
                    <span className="text-xs text-muted">
                      {two(done)} of {two(group.topics.length)}
                    </span>
                    {open ? (
                      <ChevronUp size={16} className="text-muted" aria-hidden="true" />
                    ) : (
                      <ChevronDown size={16} className="text-muted" aria-hidden="true" />
                    )}
                  </button>

                  {open && (
                    <ol className="divide-y divide-line border-t border-line">
                      {group.topics.map((topic) => (
                        <TopicRow
                          key={topic.id}
                          topic={topic}
                          locked={!skill.unlocked}
                          onTick={(isDone) => onTick(topic.id, isDone)}
                          onSaveResource={(text) => onSaveResource(topic.id, text)}
                        />
                      ))}
                    </ol>
                  )}
                </div>
              );
            })}
            {!!skill.codeReviewCount && (
              <div>
                <button type="button" aria-expanded={openName === "code-review"} onClick={() => setOpenName(openName === "code-review" ? null : "code-review")}
                  className="flex w-full items-center gap-2 bg-canvas/40 px-4 py-2.5 text-left hover:bg-muted/5 focus-visible:outline-2 focus-visible:outline-accent">
                  <span className="flex-1 text-xs font-semibold uppercase tracking-wide text-muted">Code Review Practice</span>
                  <span className="text-xs text-muted">{skill.codeReviewCount} exercises</span>
                  {openName === "code-review" ? <ChevronUp size={16} className="text-muted" aria-hidden="true" /> : <ChevronDown size={16} className="text-muted" aria-hidden="true" />}
                </button>
                {openName === "code-review" && <div ref={reviewTrigger} className="divide-y divide-line border-t border-line">
                  {CODE_REVIEW_LEVELS.map((level) => {
                    const count = skill.codeReviewCounts?.[level.id] ?? 0;
                    return <button key={level.id} type="button" data-review-difficulty={level.id} disabled={!skill.unlocked || count === 0}
                      onClick={() => setReviewLevel(level.id)}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm hover:bg-muted/5 focus-visible:outline-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50">
                      <span className="flex-1 font-medium">{level.label}</span>
                      <span className="text-xs text-muted">{count} exercises</span>
                      <ArrowRight size={15} className="text-muted" aria-hidden="true" />
                    </button>;
                  })}
                </div>}
              </div>
            )}
          </div>
        )}
      </section>

      {reviewLevel && <CodeReviewModal skillId={skill.id} skillName={skill.name} difficulty={reviewLevel} onClose={() => {
        setReviewLevel(null);
        reviewTrigger.current?.querySelector<HTMLButtonElement>(`[data-review-difficulty="${reviewLevel}"]`)?.focus();
      }} />}

      {skill.notesOnly ? (
        <p className="text-sm text-muted">{skill.notesOnlyNote ?? "Notes only. Questions will be added later."}</p>
      ) : (
        <section aria-label="Tests" className="flex flex-col gap-2">
          <div className="flex flex-wrap items-baseline gap-2">
            <h3 className="text-base font-semibold">Tests</h3>
            <small className="text-xs text-muted">{testsNote}</small>
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(236px,1fr))] gap-3">
            {skill.levels.map((level) => (
              <LevelCard key={level.level} skillId={skill.id} level={level} now={now} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
