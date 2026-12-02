import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Briefcase, Plus } from "lucide-react";

import AddJobModal from "../components/jobs/AddJobModal";
import JobFacts from "../components/jobs/JobFacts";
import AddAction from "../components/layout/AddAction";
import AutoOpenFirst from "../components/layout/AutoOpenFirst";
import SplitLayout from "../components/layout/SplitLayout";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import ListRow from "../components/ui/ListRow";
import { LoadingText } from "../components/ui/Spinner";
import { formatDate } from "../lib/dates";
import { jobsQuery } from "../lib/queries";
import LoadError from "../components/ui/LoadError";

// the left side: the saved jobs, newest first, with a button to add one
function JobList() {
  const [adding, setAdding] = useState(false); // the Add job modal is open

  const { data, isPending, isError, refetch } = useQuery(jobsQuery);

  const addJob = () => setAdding(true);

  return (
    <div className="flex flex-1 flex-col">
      <AddAction label="Add job" onClick={addJob} showBar={!!data && data.length > 0} />

      {isPending && <LoadingText>Loading your jobs…</LoadingText>}

      {isError && (
        <LoadError message="The jobs could not be loaded." onRetry={() => refetch()} />
      )}

      {data && data.length === 0 && (
        <EmptyState icon={Briefcase} message="No jobs yet. Paste a job description to start.">
          <Button onClick={addJob}>
            <Plus size={16} />
            Add job
          </Button>
        </EmptyState>
      )}

      {data && data.length > 0 && (
        <ul className="flex flex-col gap-3">
          {data.map((job) => (
            <li key={job._id}>
              <ListRow to={`/jobs/${job._id}`} date={formatDate(job.createdAt)}>
                {/* title, then company, then the facts on the last line (mt-auto keeps them at the bottom) */}
                <p className="break-words text-sm font-medium">{job.title}</p>
                <p className="mt-0.5 break-words text-sm text-muted">{job.company}</p>
                <JobFacts location={job.location} source={job.source} className="mt-auto pt-3" />
              </ListRow>
            </li>
          ))}
        </ul>
      )}

      {adding && <AddJobModal onClose={() => setAdding(false)} />}
    </div>
  );
}

// the Jobs page: the list on the left and the chosen job (or the edit form) on the right
export default function JobsPage() {
  return <SplitLayout basePath="/jobs" list={<JobList />} />;
}

// the right side with no job chosen: on a desktop the newest job opens
export function JobsIndex() {
  const { data, isPending } = useQuery(jobsQuery);

  return (
    <AutoOpenFirst
      title="Jobs"
      emptyMessage="No jobs yet. Add one to see its details here."
      basePath="/jobs"
      firstId={data?.[0]?._id}
      loading={isPending}
    />
  );
}
