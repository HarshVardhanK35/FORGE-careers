import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import { workTimeConfigQuery, workTimeKey } from "../lib/queries";
import type { WorkTimeConfig } from "../lib/workTime";

type DeviceState = "active" | "idle" | "unavailable";
type DetectionStatus = "checking" | "ready" | "permission" | "unsupported" | "denied" | "error";
interface Detector extends EventTarget {
  userState: "active" | "idle" | null;
  screenState: "locked" | "unlocked" | null;
  start(options: { threshold: number; signal: AbortSignal }): Promise<void>;
}
interface DetectorConstructor {
  new(): Detector;
  requestPermission(): Promise<PermissionState>;
}
function detectorConstructor(): DetectorConstructor | undefined {
  return (window as unknown as { IdleDetector?: DetectorConstructor }).IdleDetector;
}
const WorkTimeContext = createContext<{ detection: DetectionStatus; connected: boolean; config: WorkTimeConfig | null; enable: () => Promise<void> } | null>(null);

// Lives above the shell, so test/practice tabs also contribute to the same union of time.
export function WorkTimeProvider({ children }: { children: ReactNode }) {
  const [detection, setDetection] = useState<DetectionStatus>("checking");
  const [connected, setConnected] = useState(navigator.onLine);
  const queryClient = useQueryClient();
  const settings = useQuery(workTimeConfigQuery);
  const config = settings.data ?? null;

  async function enable() {
    if (!config) { await settings.refetch(); return; }
    const Constructor = detectorConstructor();
    if (!Constructor) { setDetection("unsupported"); return; }
    setDetection("checking");
    try {
      const permission = await Constructor.requestPermission();
      if (permission === "granted") {
        window.dispatchEvent(new Event("forge-enable-idle"));
      }
      else setDetection("denied");
    } catch { setDetection("error"); }
  }

  useEffect(() => {
    if (!config) return;
    const { idleMs, heartbeatMs } = config;
    const tabId = crypto.randomUUID();
    const controller = new AbortController();
    let seq = 0;
    let state: DeviceState = "unavailable";
    let idleForMs = idleMs;
    let disposed = false;
    let pageClosed = false;
    let permission: PermissionStatus | undefined;
    let permissionController: AbortController | undefined;
    let permissionRequest = 0;
    let detectorController: AbortController | undefined;

    function signal(close = false) {
      const body = { tabId, seq: ++seq, state, close, idleForMs };
      if (close) {
        const queued = navigator.sendBeacon("/api/time/presence", new Blob([JSON.stringify(body)], { type: "application/json" }));
        if (!queued) void fetch("/api/time/presence", { method: "POST", credentials: "include", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => {});
        return;
      }
      void api.post("/time/presence", body).then(() => {
        if (!disposed) {
          setConnected(true);
          void queryClient.invalidateQueries({ queryKey: workTimeKey });
        }
      }).catch(() => { if (!disposed) setConnected(false); });
    }
    async function configure() {
      detectorController?.abort();
      state = "unavailable";
      const Constructor = detectorConstructor();
      if (!Constructor || !window.isSecureContext) { setDetection("unsupported"); signal(); return; }
      if (permission?.state !== "granted") {
        setDetection(permission?.state === "denied" ? "denied" : "permission"); signal(); return;
      }
      const stop = new AbortController();
      detectorController = stop;
      const detector = new Constructor();
      const changed = () => {
        if (disposed || stop.signal.aborted) return;
        state = detector.userState === null ? "unavailable"
          : detector.userState === "idle" || detector.screenState === "locked" ? "idle" : "active";
        // A lock starts a break immediately; idle events use the configured inactivity threshold.
        idleForMs = detector.userState === "idle" ? idleMs : 0;
        signal();
      };
      detector.addEventListener("change", changed, { signal: stop.signal });
      try {
        await detector.start({ threshold: idleMs, signal: stop.signal });
        if (disposed || stop.signal.aborted) return;
        setDetection("ready"); changed();
      } catch {
        if (!disposed && !stop.signal.aborted) { state = "unavailable"; setDetection("error"); signal(); }
      }
    }
    const pageHide = () => { if (!pageClosed) { pageClosed = true; signal(true); } };
    const pageShow = () => { pageClosed = false; signal(); };
    const offline = () => setConnected(false);
    const online = () => signal();
    const visible = () => { if (document.visibilityState === "visible") signal(); };
    async function loadPermission() {
      const request = ++permissionRequest;
      try {
        if (detectorConstructor() && window.isSecureContext) {
          const next = await navigator.permissions.query({ name: "idle-detection" as PermissionName });
          if (disposed || request !== permissionRequest) return;
          permissionController?.abort();
          permissionController = new AbortController();
          permission = next;
          permission.addEventListener("change", () => { void configure(); }, { signal: permissionController.signal });
        }
        if (!disposed && request === permissionRequest) await configure();
      } catch { if (!disposed && request === permissionRequest) { state = "unavailable"; setDetection("error"); signal(); } }
    }
    const retry = () => { void loadPermission(); };
    window.addEventListener("pagehide", pageHide, { signal: controller.signal });
    window.addEventListener("pageshow", pageShow, { signal: controller.signal });
    window.addEventListener("online", online, { signal: controller.signal });
    window.addEventListener("offline", offline, { signal: controller.signal });
    document.addEventListener("visibilitychange", visible, { signal: controller.signal });
    window.addEventListener("forge-enable-idle", retry, { signal: controller.signal });
    signal();
    void loadPermission();
    const timer = window.setInterval(() => { if (!pageClosed) signal(); }, heartbeatMs);
    return () => {
      disposed = true;
      controller.abort(); permissionController?.abort(); detectorController?.abort(); window.clearInterval(timer);
      if (!pageClosed) signal(true);
    };
  }, [queryClient, config]);

  return <WorkTimeContext.Provider value={{ detection: settings.isError ? "error" : detection, connected, config, enable }}>{children}</WorkTimeContext.Provider>;
}
export function useWorkTime() {
  const value = useContext(WorkTimeContext);
  if (!value) throw new Error("Work time requires its provider");
  return value;
}
