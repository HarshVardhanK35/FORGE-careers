import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, CircleAlert } from "lucide-react";

import Button from "../ui/Button";
import Textarea from "../ui/Textarea";
import { api, errorMessage } from "../../lib/api";
import { isDesign, isTalk } from "../../lib/practice";
import type { PracticeItemDetail, PracticeMarkResult } from "../../lib/types";

const ANSWER_MIN = 30;
const ANSWER_MAX = 1500;

// "My answer": he explains in his own words how he built it; one AI call marks it against the key points.
export default function AnswerTab({ item, passPercent }: { item: PracticeItemDetail; passPercent: number }) {
  const queryClient = useQueryClient();
  const [text, setText] = useState(item.progress.lastAnswer);
  const [result, setResult] = useState<PracticeMarkResult | null>(null);

  const mark = useMutation({
    mutationFn: () => api.post<PracticeMarkResult>(`/practice/items/${item.id}/mark`, { answer: text.trim() }),
    onSuccess: (answer) => {
      setResult(answer);
      // the item (locked or open model answer, attempts), the list marks and the Skills page count all change
      queryClient.invalidateQueries({ queryKey: ["practice-item", item.id] });
      queryClient.invalidateQueries({ queryKey: ["practice-part", item.partId] });
      queryClient.invalidateQueries({ queryKey: ["roadmap"] });
    },
  });

  const long = text.trim().length >= ANSWER_MIN;
  const design = isDesign(item.partId);
  const talk = isTalk(item.partId);

  return (
    <div className="flex flex-col gap-5">
      <p className="text-sm text-muted">
        {talk
          ? "Say it aloud first, as you would to the interviewer, then type it in your own words. Cover the points the question asks for, and keep it short."
          : design
          ? "Answer as you would in the round, starting with the first minute in four sentences: what it does and the key number, the main boxes and the key decision, the biggest risk, and what you would change at ten times the load."
          : "You built it in your own editor. Now explain it as you would to the interviewer, in four sentences: what it does, how you built it, the risk, and what you would do next."}
      </p>

      <Textarea
        label={talk ? "My answer" : design ? "My design answer" : "How I built it"}
        rows={8}
        maxLength={ANSWER_MAX}
        value={text}
        onChange={(event) => setText(event.target.value)}
        counter={`${text.length} / ${ANSWER_MAX}`}
        hint={`${talk ? "Say it the way you would in the interview" : design ? "It ... The design is ... The risk is ... At ten times the load I would ..." : "It ... I built it by ... The risk is ... Next I would ..."} (at least ${ANSWER_MIN} characters)`}
      />

      <div className="flex flex-wrap items-center gap-3">
        <Button loading={mark.isPending} disabled={!long} onClick={() => mark.mutate()}>
          Check my answer
        </Button>
        {item.progress.attempts > 0 && (
          <span className="text-xs text-muted">
            Tries so far: {item.progress.attempts}. Best score: {item.progress.bestScore}%.
          </span>
        )}
      </div>

      {mark.isError && (
        <p role="alert" className="text-sm text-bad">
          {errorMessage(mark.error)}
        </p>
      )}

      {result && (
        <section aria-live="polite" className={`flex flex-col gap-3 rounded-xl border p-4 ${result.passed ? "border-ok" : "border-line"}`}>
          <div className="flex items-center gap-2 text-sm font-semibold">
            {result.passed ? (
              <CheckCircle2 size={18} className="text-ok" aria-hidden="true" />
            ) : (
              <CircleAlert size={18} className="text-warn" aria-hidden="true" />
            )}
            {result.passed ? `Passed: ${result.percent}%` : `Not yet: ${result.percent}% (${passPercent}% needed)`}
          </div>

          <div
            role="progressbar"
            aria-valuenow={result.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Score"
            className="relative h-2 overflow-hidden rounded-sm bg-line"
          >
            <div className={`h-full ${result.passed ? "bg-ok" : "bg-warn"}`} style={{ width: `${result.percent}%` }} />
            <div className="absolute inset-y-0 w-px bg-fg/60" style={{ left: `${passPercent}%` }} aria-hidden="true" />
          </div>

          {result.coveredPoints.length > 0 && (
            <div className="flex flex-col gap-1">
              <h3 className="text-xs font-semibold text-ok">You covered</h3>
              <ul className="list-disc pl-5 text-sm text-muted">
                {result.coveredPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          )}

          {result.missedPoints.length > 0 && (
            <div className="flex flex-col gap-1">
              <h3 className="text-xs font-semibold text-warn">You missed</h3>
              <ul className="list-disc pl-5 text-sm text-muted">
                {result.missedPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-xs text-muted">
            {result.modelAnswerUnlocked
              ? "The model answer is open in the next tab."
              : "The model answer opens when you pass, or after your second try."}
          </p>
        </section>
      )}
    </div>
  );
}
