import { Link } from "react-router-dom";
import { Check, CircleDashed, Folder } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { RoadmapProject } from "../../lib/types";
import SectionHeader from "./SectionHeader";

interface ProjectsSectionProps {
  id: string; // the address of the section on the Skills page (for example #castwise), so a page can send the reader back to it
  projects: RoadmapProject[];
  title: string; // the name of the section, for example CASTWISE
  note: string; // a short description inside the section header
  mobileNote: string;
  icon: LucideIcon;
  open: boolean; // the section is open
  onToggle: () => void;
}

// A group of project parts: how many study flows are done, and whether the part is ready.
export default function ProjectsSection({ id, projects, title, note, mobileNote, icon, open, onToggle }: ProjectsSectionProps) {
  return (
    <section id={id} className="flex scroll-mt-4 flex-col gap-2">
      <SectionHeader title={title} description={note} mobileDescription={mobileNote} icon={icon} count={`${projects.length} ${projects.length === 1 ? "part" : "parts"}`} open={open} onToggle={onToggle} />

      {open && <div className="mx-2 divide-y divide-line overflow-hidden rounded-xl border border-line bg-panel md:mx-4">
        {projects.map((project) => {
          const percent = project.flowsTotal === 0 ? 0 : Math.round((project.flowsStudied / project.flowsTotal) * 100);
          // a Machine coding or System design part that has items opens its own page; every other part is still "coming soon"
          const practice = (project.group === "machine-coding" || project.group === "system-design") && project.flowsTotal > 0;
          // the DSA problem list has its own page too
          const dsa = project.group === "dsa" && project.flowsTotal > 0;
          // a CastWise part with notes opens a page of notes (its typed questions are at the bottom of that page)
          const notes = project.notes;
          const opens = practice || dsa || notes;
          const rowClass = "flex min-h-16 flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 md:min-h-14";
          const row = (
            <>
              <div className="flex min-w-0 flex-[1_1_180px] items-center gap-3 text-sm font-medium">
                <Folder size={20} className="shrink-0 text-muted" aria-hidden="true" />
                {project.name}
              </div>

              <div className="flex w-full items-center justify-between gap-4 md:w-auto md:justify-start">
                <div className="flex flex-1 flex-col gap-1 md:w-36 md:flex-none">
                  <span className="text-xs text-muted">
                    {project.flowsTotal === 0
                      ? notes
                        ? "Notes"
                        : "Coming soon"
                      : `${dsa ? "Solved" : notes ? "Questions done" : practice ? "Done" : "Flows studied"} ${project.flowsStudied} of ${project.flowsTotal}`}
                  </span>
                  <div className="h-1 overflow-hidden rounded-sm bg-line">
                    <div className={`h-full ${project.ready ? "bg-ok" : "bg-accent"}`} style={{ width: `${percent}%` }} />
                  </div>
                </div>
                <span
                  className={`inline-flex h-6 min-w-23 items-center justify-center gap-1 rounded-full px-2 text-xs font-medium ${
                    project.ready ? "bg-ok/15 text-ok" : "border border-line text-muted"
                  }`}
                >
                  {project.ready ? <Check size={12} strokeWidth={3} aria-hidden="true" /> : <CircleDashed size={12} aria-hidden="true" />}
                  {project.ready ? "Ready" : "Not ready"}
                </span>
              </div>
            </>
          );
          return opens ? (
            <Link key={project.id} to={dsa ? "/skills/dsa" : notes ? `/skills/castwise/${project.id}` : `/skills/practice/${project.id}`} className={`${rowClass} hover:bg-line/30 focus-visible:outline-2 focus-visible:outline-accent`}>
              {row}
            </Link>
          ) : (
            <div key={project.id} className={rowClass}>
              {row}
            </div>
          );
        })}
      </div>}
    </section>
  );
}
