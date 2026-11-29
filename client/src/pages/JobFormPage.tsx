import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";

import JobForm from "../components/jobs/JobForm";
import { LoadingText } from "../components/ui/Spinner";
import { usePageTitle } from "../context/PageHeaderContext";
import { useToast } from "../context/ToastContext";
import { api, errorMessage } from "../lib/api";
import type { Job, JobInput } from "../lib/types";

// The page to edit a job (/jobs/:id/edit). A new job is added in a modal (components/jobs/AddJobModal.tsx).
export default function JobFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  usePageTitle("Edit job");

  // the saved job is loaded first
  const job = useQuery({
    queryKey: ["jobs", id],
    queryFn: () => api.get<Job>(`/jobs/${id}`),
  });

  const save = useMutation({
    mutationFn: (values: JobInput) => api.patch(`/jobs/${id}`, values),
    onSuccess: async () => {
      // ["jobs"] also matches ["jobs", id], so the list and the job page both reload
      await queryClient.invalidateQueries({ queryKey: ["jobs"] });
      showToast("Job updated");
      navigate(`/jobs/${id}`);
    },
  });

  let content;
  if (job.isPending) {
    content = <LoadingText>Loading the job…</LoadingText>;
  } else if (job.isError) {
    content = <p className="text-sm text-bad">The job could not be loaded.</p>;
  } else {
    const saved = job.data;
    content = (
      <JobForm
        // a new key rebuilds the form with the loaded values
        key={saved._id}
        initial={{
          company: saved.company,
          title: saved.title,
          source: saved.source,
          link: saved.link,
          location: saved.location,
          salaryRange: saved.salaryRange,
          description: saved.description,
          note: saved.note,
        }}
        heading="Edit job"
        submitLabel="Save changes"
        saving={save.isPending}
        error={save.isError ? errorMessage(save.error) : ""}
        onSubmit={(values) => save.mutate(values)}
        onCancel={() => navigate(`/jobs/${id}`)}
      />
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4">
      <Link to={`/jobs/${id}`} className="flex w-fit items-center gap-1 text-sm text-muted hover:text-fg">
        <ArrowLeft size={14} aria-hidden="true" />
        Back to the job
      </Link>
      {content}
    </div>
  );
}
