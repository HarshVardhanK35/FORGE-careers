import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FileText, Plus } from "lucide-react";

import AddAction from "../components/layout/AddAction";
import AutoOpenFirst from "../components/layout/AutoOpenFirst";
import SplitLayout from "../components/layout/SplitLayout";
import NewVersionModal from "../components/resumes/NewVersionModal";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import ListRow from "../components/ui/ListRow";
import { LoadingText } from "../components/ui/Spinner";
import { formatDate } from "../lib/dates";
import { versionTitle } from "../lib/resumes";
import { resumesQuery } from "../lib/queries";
import LoadError from "../components/ui/LoadError";

// the left side: the versions, newest first, with a button to add one
function ResumeList() {
  const [adding, setAdding] = useState(false);

  // useQuery: loads the list, keeps it in a cache and tells us if it is loading or failed
  const { data, isPending, isError, refetch } = useQuery(resumesQuery);

  const nextNumber = data && data.length > 0 ? data[0].versionNumber + 1 : 1;

  return (
    <div className="flex flex-1 flex-col">
      {isPending && <LoadingText>Loading your resume versions…</LoadingText>}

      {isError && (
        <LoadError message="The resume versions could not be loaded." onRetry={() => refetch()} />
      )}

      {data && data.length === 0 && (
        <EmptyState icon={FileText} message="No resume yet. Paste your resume text to get started.">
          <Button onClick={() => setAdding(true)}>
            <Plus size={16} />
            New version
          </Button>
        </EmptyState>
      )}

      {data && data.length > 0 && (
        <ul className="flex flex-col gap-3">
          {data.map((resume) => (
            <li key={resume._id}>
              <ListRow to={`/resumes/${resume._id}`} date={formatDate(resume.createdAt)}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="break-words text-sm font-medium">{versionTitle(resume)}</span>
                  {resume.isCurrent && (
                    <span className="rounded-full bg-ok/15 px-2 py-0.5 text-xs font-medium text-ok">Current</span>
                  )}
                </div>
                {resume.note && <p className="mt-1 break-words text-sm text-muted">{resume.note}</p>}
              </ListRow>
            </li>
          ))}
        </ul>
      )}

      {/* last in the page: a sticky bottom bar only stays at the bottom when it comes after the list */}
      <AddAction label="New version" onClick={() => setAdding(true)} showBar={!!data && data.length > 0} />

      {adding && <NewVersionModal nextNumber={nextNumber} onClose={() => setAdding(false)} />}
    </div>
  );
}

// the Resumes page: the list on the left and the chosen version on the right
export default function ResumesPage() {
  return <SplitLayout basePath="/resumes" list={<ResumeList />} />;
}

// the right side with no version chosen: on a desktop the current version opens
export function ResumesIndex() {
  const { data, isPending } = useQuery(resumesQuery);

  return (
    <AutoOpenFirst
      title="Resumes"
      emptyMessage="No resume yet. Add a version to see its checks here."
      basePath="/resumes"
      firstId={(data?.find((resume) => resume.isCurrent) ?? data?.[0])?._id}
      loading={isPending}
    />
  );
}
