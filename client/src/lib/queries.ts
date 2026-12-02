// The queries that two places share (the list on the left of a split page and the page that opens its first item), written once so
// that they cannot drift apart. Each gives the key and the function of a useQuery.

import { api } from "./api";
import type { ApplicationSummary, JobSummary, ResumeSummary } from "./types";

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
