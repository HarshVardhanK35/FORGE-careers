import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import Button from "../ui/Button";
import Panel from "../ui/Panel";
import LoadError from "../ui/LoadError";
import { LoadingText } from "../ui/Spinner";
import { useWorkTime } from "../../context/WorkTimeContext";
import { workTimeDayQuery } from "../../lib/queries";
import { clockLabel, durationLabel, TIME_STATUS } from "../../lib/workTime";

export function DetectionNotice({ compact = false }: { compact?: boolean }) {
  const { detection, connected, config, enable } = useWorkTime();
  if (compact) {
    if (connected && detection !== "permission" && detection !== "error") return null;
    return <div role="status" className="flex flex-wrap items-center gap-2 text-xs text-warn">
      {!connected && <span>Connection lost.</span>}
      {detection === "permission" || detection === "error" ? <Button size="sm" variant="secondary" onClick={() => { void enable(); }}>Enable inactivity detection</Button>
        : detection !== "ready" && <span>{detection === "checking" ? "Checking detection…" : detection === "denied" ? "Detection blocked. See Time log for setup." : "Device detection unavailable. See Time log."}</span>}
    </div>;
  }
  if (detection === "ready" && connected && config) return <p className="text-xs text-muted">Device inactivity detection enabled. {durationLabel(config.idleMs)} of inactivity becomes a break.</p>;
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-muted" role="status">
      {!connected && <p className="text-warn">Not connected. Missing time will be recorded as a connection break.</p>}
      {detection !== "ready" && <>
        <p>{detection === "checking" ? "Checking inactivity detection…" : detection === "unsupported" ? "Device inactivity detection is unavailable in this browser. Use a supported desktop browser over HTTPS." : detection === "denied" ? "Inactivity permission is blocked. Allow it in this site's browser settings, then reload." : detection === "error" ? "Inactivity detection could not start. Check site permissions and retry." : "Allow device inactivity detection to verify work, including time in VS Code."} Time without detection is excluded from work.</p>
        {(detection === "permission" || detection === "error") && <Button size="sm" variant="secondary" onClick={() => { void enable(); }}>Enable inactivity detection</Button>}
      </>}
    </div>
  );
}

export default function WorkTimePanel({ today }: { today: string }) {
  const { detection, connected, config } = useWorkTime();
  const showSetup = detection === "permission" || detection === "error" || !connected;
  const query = useQuery({ ...workTimeDayQuery(today), enabled: !!config });
  return (
    <Panel as="h2" compact title="Work time today" className="min-w-0 lg:gap-1.5 lg:p-3" action={<div className="flex items-center gap-3">
      {query.data && !showSetup && <span role="img" aria-label={TIME_STATUS[query.data.status]} title={TIME_STATUS[query.data.status]} className={`h-2 w-2 shrink-0 rounded-full ${query.data.status === "working" && detection === "ready" ? "bg-ok" : "bg-muted"}`} />}
      <Link to="/time" className="text-xs text-accent">Time log</Link>
    </div>}>
      {query.isPending && <LoadingText>Loading time…</LoadingText>}
      {query.isError && <LoadError message="Work time could not be loaded." onRetry={() => query.refetch()} />}
      <DetectionNotice compact />
      {query.data && <>
        <dl className="grid grid-cols-2 gap-3 text-center">
          <div><dt className="text-xs text-muted">Worked</dt><dd className="mt-1 text-xl font-semibold tabular-nums">{durationLabel(query.data.workMs)}</dd></div>
          <div><dt className="text-xs text-muted">Breaks</dt><dd className="mt-1 text-xl font-semibold tabular-nums">{durationLabel(query.data.breakMs)}</dd></div>
        </dl>
        {detection === "ready" && connected && <p className="text-xs text-muted">Sign-in {clockLabel(query.data.signIn)} · India time</p>}
      </>}
    </Panel>
  );
}
