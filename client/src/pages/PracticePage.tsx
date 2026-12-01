import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import AutoOpenFirst from "../components/layout/AutoOpenFirst";
import SplitLayout from "../components/layout/SplitLayout";
import PracticeList from "../components/practice/PracticeList";
import { api } from "../lib/api";
import { PART_NAMES } from "../lib/practice";
import type { PracticePartList } from "../lib/types";

// A practice part of the Machine coding section: the list on the left and the chosen task on the right.
export default function PracticePage() {
  const { partId = "" } = useParams();
  return <SplitLayout basePath={`/skills/practice/${partId}`} list={<PracticeList partId={partId} />} />;
}

// the right side with no task chosen: on a desktop the first task that is not done opens
export function PracticeIndex() {
  const { partId = "" } = useParams();
  const { data, isPending } = useQuery({
    queryKey: ["practice-part", partId],
    queryFn: () => api.get<PracticePartList>(`/practice/parts/${partId}`),
  });

  return (
    <AutoOpenFirst
      title={PART_NAMES[partId] ?? "Practice"}
      emptyMessage="There are no tasks in this part yet."
      basePath={`/skills/practice/${partId}`}
      firstId={(data?.items.find((item) => !item.passed) ?? data?.items[0])?.id}
      loading={isPending}
    />
  );
}
