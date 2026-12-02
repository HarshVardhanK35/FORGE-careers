import type { Stage, StageChange } from "../../lib/types";
import StageProgress from "./StageProgress";
import Panel from "../ui/Panel";

interface StageSectionProps {
  stage: Stage; // the stage now
  history: StageChange[]; // every stage reached, with its day
}

// The stage of an application: the progress bar with the day of every step reached.
// Changing the stage is in its own section (StageChangeSection).
export default function StageSection({ stage, history }: StageSectionProps) {
  return (
    <Panel title="Stage">
      <StageProgress stage={stage} history={history} />
    </Panel>
  );
}
