import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Circle } from "lucide-react";

import BackLink from "../ui/BackLink";
import Button from "../ui/Button";
import { LoadingText } from "../ui/Spinner";
import { api } from "../../lib/api";
import { isTalk, LEVEL_FILTERS, LEVEL_LABELS, NOTES_NAMES, PART_NAMES } from "../../lib/practice";
import type { PracticeLevel, PracticePartList } from "../../lib/types";

// The left side of a practice part: a way back, the level filter and the items with a mark each.
// passed = a tick, not tried yet = an empty circle. The open one is highlighted by its address.
export default function PracticeList({ partId }: { partId: string }) {
  const [filter, setFilter] = useState<PracticeLevel | "all">("all");

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["practice-part", partId],
    queryFn: () => api.get<PracticePartList>(`/practice/parts/${partId}`),
  });

  const items = data ? data.items.filter((item) => filter === "all" || item.level === filter) : [];
  const passed = data ? data.items.filter((item) => item.passed).length : 0;

  return (
    <div className="flex flex-1 flex-col gap-4">
      {/* a CastWise part read as notes goes back to its notes; every other part goes back to the Skills page */}
      <BackLink to={NOTES_NAMES[partId] ? `/skills/castwise/${partId}` : "/skills"}>{NOTES_NAMES[partId] ?? "Skills"}</BackLink>
      <div className="flex flex-col gap-3">
        <h2 className="text-base font-semibold">{PART_NAMES[partId] ?? "Practice"}</h2>
        {data && (
          <p className="-mt-2 text-xs text-muted">
            Done {passed} of {data.items.length}. An item is done when your explanation scores {data.passPercent}% or more.
          </p>
        )}
      </div>

      <div className={`flex flex-wrap gap-2 ${isTalk(partId) ? "hidden" : ""}`} role="group" aria-label="Filter by level">
        {LEVEL_FILTERS.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={filter === option.value}
            onClick={() => setFilter(option.value)}
            className={`rounded-full border px-3 py-1 text-xs font-medium focus-visible:outline-2 focus-visible:outline-accent ${
              filter === option.value ? "border-accent bg-accent/15 text-accent" : "border-line text-muted hover:text-fg"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {isPending && <LoadingText>Loading the tasks…</LoadingText>}

      {isError && (
        <div className="flex flex-col items-start gap-3">
          <p className="text-sm text-bad">The tasks could not be loaded.</p>
          <Button variant="secondary" size="sm" onClick={() => refetch()}>
            Try again
          </Button>
        </div>
      )}

      {data && (
        <ul className="flex flex-col gap-2">
          {items.map((item, index) => (
            <li key={item.id} className="flex flex-col gap-2">
              {item.group && item.group !== items[index - 1]?.group && (
                <h3 className={`text-xs font-semibold uppercase tracking-wide text-muted ${index > 0 ? "pt-3" : ""}`}>{item.group}</h3>
              )}
              <NavLink
                to={`/skills/practice/${partId}/${item.id}`}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl border bg-panel px-3 py-3 focus-visible:outline-2 focus-visible:outline-accent ${
                    isActive ? "border-accent" : "border-line hover:border-muted"
                  }`
                }
              >
                {item.passed ? (
                  <CheckCircle2 size={18} className="shrink-0 text-ok" aria-label="Done" />
                ) : (
                  <Circle size={18} className="shrink-0 text-muted" aria-label="Not done yet" />
                )}
                <div className="min-w-0 flex-1">
                  <div className="break-words text-sm font-medium">{item.title}</div>
                  <div className="text-xs text-muted">
                    {[isTalk(partId) ? null : LEVEL_LABELS[item.level], item.attempts > 0 ? `best ${item.bestScore}%` : null].filter(Boolean).join(" · ")}
                  </div>
                </div>
              </NavLink>
            </li>
          ))}
          {items.length === 0 && <li className="text-sm text-muted">Nothing at this level.</li>}
        </ul>
      )}
    </div>
  );
}
