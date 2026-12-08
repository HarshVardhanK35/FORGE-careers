import { useQuery } from "@tanstack/react-query";
import Button from "../ui/Button";
import SummaryPanel from "./SummaryPanel";
import LoadError from "../ui/LoadError";
import { LoadingText } from "../ui/Spinner";
import { useWorkTime } from "../../context/WorkTimeContext";
import { workTimeDayQuery } from "../../lib/queries";
import { durationLabel, TIME_STATUS } from "../../lib/workTime";

export function DetectionNotice({ compact = false, onEnable }: { compact?: boolean; onEnable?: () => void }) {
  const { detection, connected, config, enable } = useWorkTime();
  const requestDetection = onEnable ?? (() => { void enable(); });
  if (compact) {
    if (connected && detection !== "permission" && detection !== "error" && detection !== "denied") return null;
    return <div role="status" className="flex flex-wrap items-center gap-2 text-xs text-warn">
      {!connected && <span>Connection lost.</span>}
      {detection === "permission" || detection === "error" ? <Button data-enable-inactivity size="sm" variant="secondary" onClick={requestDetection}>Enable inactivity detection</Button>
        : detection !== "ready" && <span>{detection === "checking" ? "Checking detection…" : detection === "denied" ? "Detection blocked. See Time log for setup." : "Device detection unavailable. See Time log."}</span>}
    </div>;
  }
  if (detection === "ready" && connected && config) return <p className="text-xs text-muted">Device inactivity detection enabled. {durationLabel(config.idleMs)} of inactivity becomes a break.</p>;
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-muted" role="status">
      {!connected && <p className="text-warn">Not connected. Missing time will be recorded as a connection break.</p>}
      {detection !== "ready" && <>
        <p>{detection === "checking" ? "Checking inactivity detection…" : detection === "unsupported" ? "Device inactivity detection is unavailable in this browser. Use a supported desktop browser over HTTPS." : detection === "denied" ? "Inactivity permission is blocked. Allow it in this site's browser settings, then reload." : detection === "error" ? "Inactivity detection could not start. Check site permissions and retry." : "Allow device inactivity detection to verify work, including time in VS Code."} Time without detection is excluded from work.</p>
        {(detection === "permission" || detection === "error") && <Button size="sm" variant="secondary" onClick={requestDetection}>Enable inactivity detection</Button>}
      </>}
    </div>
  );
}

export default function WorkTimePanel({ today, onEnableDetection }: { today: string; onEnableDetection?: () => void }) {
  const { detection, connected, config } = useWorkTime();
  const showSetup = detection === "permission" || detection === "error" || !connected;
  const query = useQuery({ ...workTimeDayQuery(today), enabled: !!config });
  return (
    <SummaryPanel title="Work time today" actionTo="/time" actionLabel="Time log"
      titleSuffix={query.data && !showSetup && <span role="img" aria-label={TIME_STATUS[query.data.status]} title={TIME_STATUS[query.data.status]} className={`h-2 w-2 shrink-0 -translate-y-px self-center rounded-full ${query.data.status === "working" && detection === "ready" ? "bg-ok" : "bg-muted"}`} />}
      metrics={query.data ? [
        { label: "Worked", value: durationLabel(query.data.workMs) },
        { label: "Breaks", value: durationLabel(query.data.breakMs) },
      ] : undefined}>
      {query.isPending && <LoadingText>Loading time…</LoadingText>}
      {query.isError && <LoadError message="Work time could not be loaded." onRetry={() => query.refetch()} />}
      <DetectionNotice compact onEnable={onEnableDetection} />
    </SummaryPanel>
  );
}
