import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { useToast } from "../../context/ToastContext";
import { api, errorMessage } from "../../lib/api";
import type { JobInput, SavedJob } from "../../lib/types";
import Modal from "../ui/Modal";
import JobForm from "./JobForm";

const EMPTY_JOB: JobInput = {
  company: "",
  title: "",
  source: "",
  link: "",
  location: "",
  salaryRange: "",
  description: "",
  note: "",
};

// The form to add a job, in a modal that dims the page behind it. After the save, the new job opens.
export default function AddJobModal({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const save = useMutation({
    mutationFn: (values: JobInput) => api.post<SavedJob>("/jobs", values),
    onSuccess: async (saved) => {
      // the list of jobs is out of date now, so it is loaded again before the modal closes
      await queryClient.invalidateQueries({ queryKey: ["jobs"] });
      if (saved.duplicate) showToast("Saved. You already had a job with this company and title.");
      else showToast("Job saved");
      onClose();
      navigate(`/jobs/${saved.job._id}`);
    },
  });

  return (
    <Modal title="Add a job" onClose={onClose} large>
      <JobForm
        inModal
        initial={EMPTY_JOB}
        heading="Add a job"
        submitLabel="Save job"
        saving={save.isPending}
        error={save.isError ? errorMessage(save.error) : ""}
        onSubmit={(values) => save.mutate(values)}
        onCancel={onClose}
      />
    </Modal>
  );
}
