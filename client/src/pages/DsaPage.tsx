import { useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ChevronDown, ExternalLink } from "lucide-react";

import Button from "../components/ui/Button";
import { LoadingText } from "../components/ui/Spinner";
import { usePageTitle } from "../context/PageHeaderContext";
import { useToast } from "../context/ToastContext";
import { api, errorMessage } from "../lib/api";
import type { DsaList } from "../lib/types";

// The DSA problem list: 10 patterns with 3 problems each. He solves a problem on the free site (the link opens in a new tab)
// and ticks it here. There are only two states: not solved and solved.
export default function DsaPage() {
  usePageTitle("DSA problem list");
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const [openId, setOpenId] = useState<string | null>(null);

  const list = useQuery({ queryKey: ["dsa"], queryFn: () => api.get<DsaList>("/dsa") });

  const tick = useMutation({
    mutationFn: ({ problemId, solved }: { problemId: string; solved: boolean }) =>
      api.patch<{ solved: string[] }>(`/dsa/problems/${problemId}`, { solved }),
    onSuccess: (answer) => {
      queryClient.setQueryData<DsaList>(["dsa"], (before) => (before ? { ...before, solved: answer.solved } : before));
      queryClient.invalidateQueries({ queryKey: ["roadmap"] }); // the Skills page count changes
    },
    onError: (error) => showToast(errorMessage(error), "error"),
  });

  if (list.isPending) return <LoadingText>Loading the problem list…</LoadingText>;

  if (list.isError) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-sm text-bad">The problem list could not be loaded.</p>
        <Button variant="secondary" size="sm" onClick={() => list.refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  const { patterns, solved } = list.data;
  const total = patterns.reduce((count, pattern) => count + pattern.problems.length, 0);
  const percent = total === 0 ? 0 : Math.round((solved.length / total) * 100);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 pb-8">
      <div className="flex flex-col gap-3">
        <Link to="/skills" className="inline-flex w-fit items-center gap-1.5 text-xs text-accent hover:underline">
          <ArrowLeft size={14} aria-hidden="true" />
          Skills
        </Link>
        <h2 className="text-base font-semibold">DSA problem list</h2>
        <p className="-mt-2 text-xs text-muted">
          Solve each problem on LeetCode, in JavaScript, then tick it here. Open a pattern to see when to use it.
        </p>
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium">
            Solved {solved.length} of {total}
          </span>
          <div
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Solved problems"
            className="h-2 overflow-hidden rounded-sm bg-line"
          >
            <div className="h-full bg-ok" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </div>

      <ul className="flex flex-col gap-3">
        {patterns.map((pattern) => {
          const done = pattern.problems.filter((problem) => solved.includes(problem.id)).length;
          const open = openId === pattern.id;
          return (
            <li key={pattern.id} className="overflow-hidden rounded-xl border border-line bg-panel">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenId(open ? null : pattern.id)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-accent"
              >
                <span className="text-sm font-medium">{pattern.name}</span>
                <span className="flex shrink-0 items-center gap-2 text-xs text-muted">
                  {done} of {pattern.problems.length}
                  <ChevronDown size={16} aria-hidden="true" className={open ? "rotate-180" : ""} />
                </span>
              </button>

              {open && (
                <div className="flex flex-col gap-3 border-t border-line px-4 py-3">
                  <p className="text-sm text-muted">{pattern.whenToUse}</p>
                  <ul className="flex flex-col gap-2">
                    {pattern.problems.map((problem) => {
                      const isSolved = solved.includes(problem.id);
                      return (
                        <li key={problem.id} className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            aria-label={`${problem.title}: solved`}
                            checked={isSolved}
                            disabled={tick.isPending}
                            onChange={() => tick.mutate({ problemId: problem.id, solved: !isSolved })}
                            className="h-4 w-4 shrink-0 accent-accent"
                          />
                          <a
                            href={problem.url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex min-w-0 flex-1 items-center gap-1.5 text-sm text-accent hover:underline"
                          >
                            <span className="break-words">{problem.title}</span>
                            <ExternalLink size={13} className="shrink-0" aria-hidden="true" />
                          </a>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
                              problem.difficulty === "easy" ? "bg-ok/15 text-ok" : "bg-warn/15 text-warn"
                            }`}
                          >
                            {problem.difficulty === "easy" ? "Easy" : "Medium"}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
