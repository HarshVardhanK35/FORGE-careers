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
import Input from "../components/ui/Input";
import ListRow from "../components/ui/ListRow";
import { LoadingText } from "../components/ui/Spinner";
import { formatDate } from "../lib/dates";
import { jobsQuery } from "../lib/queries";
import LoadError from "../components/ui/LoadError";

const MAX_SEARCH = 50; // the same cap as the company name of a job

// the left side: the saved jobs, newest first, with a search box (company name only) and a button to add one
function JobList() {
  const [adding, setAdding] = useState(false); // the Add job modal is open
  const [search, setSearch] = useState("");

  const { data, isPending, isError, refetch } = useQuery(jobsQuery);

  const addJob = () => setAdding(true);

  // only the jobs whose company name contains the text (capital letters do not matter)
  const text = search.trim().toLowerCase();
  const shown = data ? data.filter((job) => job.company.toLowerCase().includes(text)) : [];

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
        <div className="sticky -top-4 z-10 -mt-4 bg-canvas pb-4 pt-4 md:top-0 md:mt-0 md:pt-0">
          {/* sticky: stays at the top while the list scrolls. On a phone the main area scrolls (16 px of padding, so the band reaches up into it); on a desktop this side scrolls */}
          <Input
            label="Search by company"
            type="search"
            value={search}
            maxLength={MAX_SEARCH}
            counter={`${search.length}/${MAX_SEARCH}`}
            placeholder="Company name"
            autoComplete="off"
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      )}

      {data && data.length > 0 && shown.length === 0 && (
        <p className="text-sm text-muted">No job has a company name with that text.</p>
      )}

      {shown.length > 0 && (
        <ul className="flex flex-col gap-3">
          {shown.map((job) => (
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
