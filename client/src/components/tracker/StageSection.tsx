import type { Stage, StageChange } from "../../lib/types";
import StageProgress from "./StageProgress";

interface StageSectionProps {
  stage: Stage; // the stage now
  history: StageChange[]; // every stage reached, with its day
}

// The stage of an application: the progress bar with the day of every step reached.
// Changing the stage is in its own section (StageChangeSection).
export default function StageSection({ stage, history }: StageSectionProps) {
  return (
    <section className="flex flex-col gap-4 rounded-xl border border-line bg-panel p-4" aria-label="Stage">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-muted">Stage</h3>
      <StageProgress stage={stage} history={history} />
    </section>
  );
}
