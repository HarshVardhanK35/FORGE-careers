import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { BellRing, ListChecks } from "lucide-react";

import AutoOpenFirst from "../components/layout/AutoOpenFirst";
import CompanySearch from "../components/layout/CompanySearch";
import BackToTop from "../components/ui/BackToTop";
import SplitLayout from "../components/layout/SplitLayout";
import StageBadge from "../components/tracker/StageBadge";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import ListRow from "../components/ui/ListRow";
import SelectMenu from "../components/ui/SelectMenu";
import { LoadingText } from "../components/ui/Spinner";
import { api } from "../lib/api";
import { formatDate, isDue } from "../lib/dates";
import { STAGE_LABELS, STAGE_ORDER, isFinalStage } from "../lib/stages";
import { applicationsQuery } from "../lib/queries";
import type { ApplicationStats, Stage } from "../lib/types";
import LoadError from "../components/ui/LoadError";

const ALL = "all";

// the left side: the applications, newest first, with a search box (company name only) and a filter by stage
function ApplicationList() {
  // the Home page links here with ?stage=applied, so the filter can start on a stage
  const [searchParams] = useSearchParams();
  const fromAddress = searchParams.get("stage");
  const [stage, setStage] = useState<string>(
    fromAddress && STAGE_ORDER.includes(fromAddress as Stage) ? fromAddress : ALL,
  );

  const [search, setSearch] = useState("");

  // the numbers for the filter ("Applied (4)"); the same data as the "Applied today" chip
  const stats = useQuery({
    queryKey: ["applications", "stats"],
    queryFn: () => api.get<ApplicationStats>("/applications/stats"),
  });

  const { data, isPending, isError, refetch } = useQuery(applicationsQuery(stage));

  const counts = stats.data?.perStage;
  const options = [
    { value: ALL, label: stats.data ? `All (${stats.data.total})` : "All" },
    ...STAGE_ORDER.map((name) => ({
      value: name,
      label: counts ? `${STAGE_LABELS[name]} (${counts[name]})` : STAGE_LABELS[name],
    })),
  ];

  // only the applications whose company name contains the text (capital letters do not matter)
  const text = search.trim().toLowerCase();
  const shown = data ? data.filter((application) => application.jobId.company.toLowerCase().includes(text)) : [];

  return (
    <div className="flex flex-1 flex-col">
      {/* the search box and the stage filter stay together at the top while the list scrolls; the band's own
          bottom padding is the gap above the list */}
      {!!stats.data && stats.data.total > 0 ? (
        <CompanySearch
          value={search}
          onChange={setSearch}
          summary={options.find((option) => option.value === stage)?.label ?? ""}
          filter={{ label: "Stage", value: stage, options, onChange: setStage, active: stage !== ALL }}
        />
      ) : (
        <div className="pb-4">
          <SelectMenu label="Stage" value={stage} options={options} onChange={setStage} />
        </div>
      )}

      {isPending && <LoadingText>Loading your applications…</LoadingText>}

      {isError && (
        <LoadError message="The applications could not be loaded." onRetry={() => refetch()} />
      )}

      {data && data.length === 0 && (
        <EmptyState icon={ListChecks}>
          {stage === ALL ? (
            <>
              <p className="text-sm text-muted">Nothing tracked yet. Mark a job as applied to see it here.</p>
              <Link to="/jobs">
                <Button variant="secondary" tabIndex={-1}>
                  Go to Jobs
                </Button>
              </Link>
            </>
          ) : (
            <p className="text-sm text-muted">No applications in this stage.</p>
          )}
        </EmptyState>
      )}

      {data && data.length > 0 && shown.length === 0 && (
        <p className="text-sm text-muted">No application has a company name with that text.</p>
      )}

      {shown.length > 0 && (
        <ul className="flex flex-col gap-3">
          {shown.map((application) => (
            <li key={application._id}>
              <ListRow to={`/tracker/${application._id}`} date={formatDate(application.appliedAt)}>
                <p className="break-words text-sm font-medium">{application.jobId.title}</p>
                <p className="mt-0.5 break-words text-sm text-muted">{application.jobId.company}</p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
                  <StageBadge stage={application.stage} />
                  {/* a follow-up that is due today or earlier (a final application needs none) */}
                  {!isFinalStage(application.stage) && isDue(application.followUpDate) && (
                    <span className="flex items-center gap-1 rounded-full bg-warn/15 px-2 py-0.5 text-xs font-medium text-warn">
                      <BellRing size={12} aria-hidden="true" />
                      Follow up
                    </span>
                  )}
                </div>
              </ListRow>
            </li>
          ))}
        </ul>
      )}

      <BackToTop inPane />
    </div>
  );
}

// the Tracker page: the list on the left and the chosen application on the right
export default function TrackerPage() {
  return <SplitLayout basePath="/tracker" list={<ApplicationList />} />;
}

// the right side with no application chosen: on a desktop the newest application opens
export function TrackerIndex() {
  const { data, isPending } = useQuery(applicationsQuery(ALL));

  return (
    <AutoOpenFirst
      title="Tracker"
      emptyMessage="No applications yet. Mark a job as applied to see it here."
      basePath="/tracker"
      firstId={data?.[0]?._id}
      loading={isPending}
    />
  );
}
