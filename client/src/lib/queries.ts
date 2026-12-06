// The queries that two places share (the list on the left of a split page and the page that opens its first item), written once so
// that they cannot drift apart. Each gives the key and the function of a useQuery.

import { api } from "./api";
import type { ApplicationSummary, JobSummary, ResumeSummary } from "./types";
import type { TimeDay, WorkTimeConfig } from "./workTime";

export const workTimeKey = ["work-time"] as const;
export const workTimeDayQuery = (date: string) => ({
  queryKey: [...workTimeKey, date],
  queryFn: () => api.get<TimeDay>(`/time/day?date=${date}`),
  // Presence signals drive updates. Refetch on focus as a recovery path, without a second polling timer.
  staleTime: Infinity,
  refetchOnWindowFocus: "always" as const,
});
export const workTimeConfigQuery = {
  queryKey: ["work-time-config"],
  queryFn: async () => {
    const config = await api.get<WorkTimeConfig>("/time/config");
    if (!Number.isFinite(config.heartbeatMs) || config.heartbeatMs < 1000 || !Number.isFinite(config.idleMs) || config.idleMs < 60_000 || !Number.isInteger(config.retentionDays) || config.retentionDays < 1 || !Number.isFinite(config.breakDisplayMinMs)) {
      throw new Error("Invalid work-time configuration");
    }
    return config;
  },
  staleTime: 60_000,
};

export const jobsQuery = {
  queryKey: ["jobs"],
  queryFn: () => api.get<JobSummary[]>("/jobs"),
};

export const resumesQuery = {
  queryKey: ["resumes"],
  queryFn: () => api.get<ResumeSummary[]>("/resumes"),
};

// the applications, all of them or only one stage
export const applicationsQuery = (stage: string) => ({
  queryKey: ["applications", "list", stage],
  queryFn: () => api.get<ApplicationSummary[]>(stage === "all" ? "/applications" : `/applications?stage=${stage}`),
});
