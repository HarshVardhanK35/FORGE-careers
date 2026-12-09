import { useEffect, useId, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import type { ReactNode } from "react";

import Button from "../ui/Button";
import LoadError from "../ui/LoadError";
import Modal from "../ui/Modal";
import { LoadingText } from "../ui/Spinner";
import CodeBlock from "../test/CodeBlock";
import { api, errorMessage } from "../../lib/api";
import { CODE_REVIEW_LEVELS } from "../../lib/codeReview";
import type { CodeReviewDifficulty, CodeReviewExercise } from "../../lib/codeReview";

function Reveal({ label, open, onToggle, children }: { label: string; open: boolean; onToggle: () => void; children: ReactNode }) {
  const id = useId();
  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}
        className="flex w-full items-center justify-between gap-3 bg-canvas/40 px-3 py-3 text-left text-sm font-medium hover:bg-muted/5 focus-visible:outline-2 focus-visible:outline-accent">
        {label}{open ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
      </button>
      <div id={id} hidden={!open}>
        {open && <div className="flex min-w-0 flex-col gap-4 border-t border-line p-3">{children}</div>}
      </div>
    </div>
  );
}

function Points({ items }: { items: string[] }) {
  return <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">{items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
}

function Viewer({ exercises }: { exercises: CodeReviewExercise[] }) {
  const [page, setPage] = useState(0);
  const [reveal, setReveal] = useState<"hint" | "solution" | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const body = useRef<HTMLElement>(null);
  const headingId = useId();
  const exercise = exercises[page];

  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }, [page]);

  function navigate(next: number) {
    setReveal(null);
    setPage(next);
  }

  return (
    <>
      <section ref={body} aria-labelledby={headingId} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 md:px-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <span>{CODE_REVIEW_LEVELS.find((level) => level.id === exercise.difficulty)?.label}</span><span aria-hidden="true">/</span>
          <span>{exercise.environment === "browser" ? "Browser" : "Node.js"}</span>
        </div>
        <h3 id={headingId} ref={heading} tabIndex={-1} className="mt-2 text-lg font-semibold outline-none">{exercise.title}</h3>
        <p className="my-4 text-sm leading-relaxed">{exercise.scenario}</p>
        <div className="flex min-w-0 flex-col gap-4">
          {exercise.html && <CodeBlock code={exercise.html} label="HTML fixture" />}
          <CodeBlock code={exercise.code} label="Code to review" />
          <Reveal label="Hint" open={reveal === "hint"} onToggle={() => setReveal(reveal === "hint" ? null : "hint")}>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Expected behaviour</h4>
            <Points items={exercise.hint.expectedBehavior} />
          </Reveal>
          <Reveal label="Solution" open={reveal === "solution"} onToggle={() => setReveal(reveal === "solution" ? null : "solution")}>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Root cause</h4>
            <Points items={exercise.solution.rootCause} />
            <CodeBlock code={exercise.solution.fixedCode} label="Corrected code" />
            <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Explanation</h4>
            <Points items={exercise.solution.explanation} />
            <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Verification cases</h4>
            <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed">
              {exercise.solution.checks.map((check, i) => <li key={i}><p>{check.action}</p><p className="mt-1 text-muted">{check.expected}</p></li>)}
            </ol>
          </Reveal>
        </div>
      </section>
      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-line px-3 py-3 md:px-5">
        <Button variant="secondary" size="sm" disabled={page === 0} onClick={() => navigate(page - 1)} aria-label="Previous exercise">
          <ArrowLeft size={14} aria-hidden="true" /><span className="hidden sm:inline">Previous</span>
        </Button>
        <span aria-live="polite" aria-atomic="true" className="text-xs tabular-nums text-muted">Exercise {page + 1} of {exercises.length}</span>
        <Button variant="secondary" size="sm" disabled={page === exercises.length - 1} onClick={() => navigate(page + 1)} aria-label="Next exercise">
          <span className="hidden sm:inline">Next</span><ArrowRight size={14} aria-hidden="true" />
        </Button>
      </div>
    </>
  );
}

export default function CodeReviewModal({ skillId, skillName, difficulty, onClose }: { skillId: string; skillName: string; difficulty: CodeReviewDifficulty; onClose: () => void }) {
  const query = useQuery({ queryKey: ["code-review", skillId], queryFn: () => api.get<CodeReviewExercise[]>(`/roadmap/skills/${skillId}/code-review`), staleTime: Infinity });
  const exercises = query.data?.filter((exercise) => exercise.difficulty === difficulty) ?? [];
  const label = CODE_REVIEW_LEVELS.find((level) => level.id === difficulty)!.label;
  return (
    <Modal title={`${skillName} - ${label} Code Review`} onClose={onClose} wide bodyClassName="flex min-h-0 flex-col !overflow-hidden !p-0">
      {query.isPending ? <div className="p-4"><LoadingText>Loading exercises...</LoadingText></div>
        : query.isError ? <div className="p-4"><LoadError message={errorMessage(query.error)} onRetry={() => { void query.refetch(); }} /></div>
        : exercises.length === 0 ? <p className="p-4 text-sm text-muted">Exercises are not available yet.</p>
        : <Viewer key={difficulty} exercises={exercises} />}
    </Modal>
  );
}
