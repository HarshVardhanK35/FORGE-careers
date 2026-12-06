import { useState } from "react";
import { Clock3 } from "lucide-react";

import Modal from "../ui/Modal";
import { DAY_PLANS, formatMinutes, LEARNING_ORDER } from "../../lib/dailyPlan";
import type { DayPlan } from "../../lib/dailyPlan";

const STORAGE_KEY = "forge.dailyPlan";

function savedPlan(): DayPlan {
  try {
    // A retired 11.5-hour choice falls back to the normal routine.
    return DAY_PLANS.find((plan) => plan.id === localStorage.getItem(STORAGE_KEY)) ?? DAY_PLANS[0];
  } catch {
    return DAY_PLANS[0];
  }
}

export default function DailyPlanModal({ onClose }: { onClose: () => void }) {
  const [plan, setPlan] = useState<DayPlan>(savedPlan);
  const total = plan.blocks.reduce((sum, block) => sum + block.minutes, 0);

  function choose(next: DayPlan) {
    setPlan(next);
    try {
      localStorage.setItem(STORAGE_KEY, next.id);
    } catch {
      // Remembering this preference is optional.
    }
  }

  return (
    <Modal title="Daily plan" onClose={onClose} wide>
      <div className="flex flex-col gap-6">
        <section aria-labelledby="daily-routine-title" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 id="daily-routine-title" className="font-semibold">Your daily routine</h3>
            <div role="group" aria-label="Daily focused time" className="flex gap-2">
              {DAY_PLANS.map((option) => (
                <button key={option.id} type="button" aria-pressed={option.id === plan.id} onClick={() => choose(option)}
                  className={`rounded-lg border px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-accent ${
                    option.id === plan.id ? "border-accent bg-accent/15 text-accent" : "border-line text-muted hover:text-fg"
                  }`}>
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <p className="text-sm text-muted">{plan.note} Choose the order of your blocks around your day.</p>
          <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-canvas">
            {plan.blocks.map((block) => (
              <li key={block.title} className="px-3 py-3 md:px-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <span className="text-sm font-medium">{block.title}</span>
                  <span className="shrink-0 text-sm tabular-nums text-accent">{formatMinutes(block.minutes)}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">{block.detail}</p>
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-2 text-sm font-medium">
            <Clock3 size={16} aria-hidden="true" className="text-accent" />
            {formatMinutes(total)} focused time · breaks excluded
          </p>
        </section>
        <section aria-labelledby="learning-order-title" className="flex flex-col gap-3">
          <h3 id="learning-order-title" className="font-semibold">Learn in this order</h3>
          <p className="text-sm text-muted">Keep one main Required skill at a time. Check familiar basics quickly and spend longer on gaps. This is guidance, not a change to skill unlocks.</p>
          <ol className="flex flex-col gap-3">
            {LEARNING_ORDER.map((step, index) => (
              <li key={step.title} className="flex gap-3 text-sm">
                <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-medium text-accent">{index + 1}</span>
                <div className="min-w-0">
                  <p className="font-medium">{step.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section aria-labelledby="practice-rules-title" className="rounded-xl border border-line bg-canvas p-4">
          <h3 id="practice-rules-title" className="font-semibold">Make the practice count</h3>
          <p className="mt-2 text-sm leading-relaxed">Read → close the notes → explain aloud → code from memory → change a requirement → review mistakes.</p>
          <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted">
            <li>Move forward when you can explain the topic and solve a small variation. Revisit gaps instead of waiting for perfection.</li>
            <li>Twice weekly, replace a coding block with a mock: one technical interview and one timed coding session. Do not add extra hours.</li>
            <li>Connect Moderate skills to your practice. Add two short System design sessions weekly once the frontend foundation feels comfortable, replacing existing study time.</li>
            <li>Use Job Search Tips during applications. Leave Career Growth, Skippable and the nine additional notes-only skills until later unless an interview needs them.</li>
            <li>Apply while learning. When an interview is booked, prioritize its requirements and your weak areas.</li>
            <li>Take short breaks between focused blocks and count them separately. Review the workload after your first week of actual study.</li>
          </ul>
        </section>
        <p className="text-xs text-muted">Use Home → Today for the specific tasks you choose each morning. Aim for independent understanding and working code, not a fixed number of topics.</p>
      </div>
    </Modal>
  );
}
