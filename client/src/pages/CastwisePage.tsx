import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight } from "lucide-react";

import NotesBlock from "../components/castwise/NotesBlocks";
import OnThisPage, { useActiveSection } from "../components/layout/OnThisPage";
import BackLink from "../components/ui/BackLink";
import BackToTop from "../components/ui/BackToTop";
import { LoadingText } from "../components/ui/Spinner";
import { usePageTitle } from "../context/PageHeaderContext";
import { api } from "../lib/api";
import type { CastwisePart, PracticePartList } from "../lib/types";
import LoadError from "../components/ui/LoadError";

// A heading is split before its last word, so that the last word and the badge can stay together
const headingStart = (heading: string) => {
  const cut = heading.lastIndexOf(" ");
  return cut < 0 ? "" : heading.slice(0, cut + 1);
};
const headingEnd = (heading: string) => heading.slice(heading.lastIndexOf(" ") + 1);

// A CastWise part that is read as notes: sections made of simple blocks. If the part has typed questions, a card at the
// bottom opens them (the same screen as Machine coding).
export default function CastwisePage() {
  const { partId = "", chapterId } = useParams();

  const part = useQuery({
    queryKey: ["castwise", partId],
    queryFn: () => api.get<CastwisePart>(`/castwise/${partId}`),
  });

  // the typed questions of the part (a 404 means the part has none yet)
  const questions = useQuery({
    queryKey: ["practice-part", partId],
    queryFn: () => api.get<PracticePartList>(`/practice/parts/${partId}`),
    retry: false,
  });

  usePageTitle(part.data?.title ?? "CastWise");

  // a part made of chapters shows one chapter at a time, each with its own address
  const isChapters = part.data?.chapters === true;
  const chapterIndex = Math.max(0, (part.data?.sections ?? []).findIndex((section) => section.id === chapterId));

  // the side navigation of a long page: a link for each section, the one being read is marked
  const sectionIds = isChapters ? [] : (part.data?.sections ?? []).map((section) => section.id);
  const activeId = useActiveSection(sectionIds);

  // a new chapter starts at the top of the page
  useEffect(() => {
    document.getElementById("castwise-top")?.scrollIntoView({ block: "start" });
  }, [chapterId]);

  if (part.isPending) return <LoadingText>Loading the notes…</LoadingText>;

  if (part.isError) {
    return (
      <LoadError message="The notes could not be loaded." onRetry={() => part.refetch()} />
    );
  }

  const sections = isChapters ? [part.data.sections[chapterIndex]] : part.data.sections;
  const previous = isChapters ? part.data.sections[chapterIndex - 1] : undefined;
  const next = isChapters ? part.data.sections[chapterIndex + 1] : undefined;
  const noun = part.data.sections.some((section) => section.group) ? "lesson" : "chapter"; // a course has lessons in modules
  const chapterLink = (id: string) => `/skills/castwise/${partId}/${id}`;
  const skillsLink = partId.startsWith("hr-") ? "/skills#behavioural" : partId.startsWith("tips-") ? "/skills#tips" : partId.startsWith("career-") ? "/skills#career" : "/skills#castwise"; // the section of the Skills page this part belongs to
  const done = questions.data ? questions.data.items.filter((item) => item.passed).length : 0;

  return (
    <div id="castwise-top" className="mx-auto flex w-full max-w-6xl scroll-mt-4 flex-col gap-4 pb-10 xl:max-w-7xl">
      {/* a wide screen shows this link in the side navigation instead */}
      <BackLink to={skillsLink} className="lg:hidden">
        Skills
      </BackLink>

      <div className="flex flex-col gap-4 lg:flex-row lg:gap-10">
      {isChapters ? (
        <OnThisPage
          title="Chapters"
          back={<BackLink inline to={skillsLink}>Skills</BackLink>}
          items={part.data.sections.map((section) => ({ id: section.id, label: section.short, to: chapterLink(section.id), group: section.group, tag: section.level === "deeper" ? "deeper" : undefined }))}
          activeId={part.data.sections[chapterIndex].id}
        />
      ) : (
        <OnThisPage
          back={<BackLink inline to={skillsLink}>Skills</BackLink>}
          items={part.data.sections.map((section) => ({ id: section.id, label: section.short }))}
          activeId={activeId}
        />
      )}
      <div className="flex min-w-0 max-w-3xl flex-1 flex-col gap-8 xl:max-w-4xl">
      <div className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">{part.data.title}</h2>
        <p className="text-sm text-muted">{part.data.intro}</p>
      </div>

      {sections.map((section) => (
        <section key={section.id} id={section.id} className="flex scroll-mt-4 flex-col gap-4">
          <h3 className="break-words border-b border-line pb-2 text-[clamp(0.95rem,3.8vw,1.125rem)] font-semibold leading-snug md:text-base">
            {/* the badge belongs to the last word, so it follows the title on the same line and never stands alone on the next one */}
            {headingStart(section.heading)}
            <span className="whitespace-nowrap">
              {headingEnd(section.heading)}
              {section.level && (
                <span
                  className={`ml-2 inline-block rounded-full border px-2 py-0.5 align-middle text-[11px] font-medium leading-none ${
                    section.level === "core" ? "border-accent/40 bg-accent/10 text-accent" : "border-line text-muted"
                  }`}
                >
                  {section.level === "core" ? "Core" : "Going deeper"}
                </span>
              )}
            </span>
          </h3>
          {section.blocks.map((block, index) => (
            <NotesBlock key={index} block={block} />
          ))}
        </section>
      ))}

      {isChapters && (previous || next) && (
        <nav aria-label={noun === "lesson" ? "Lessons" : "Chapters"} className="grid grid-cols-2 gap-3">
          {previous && (
            <Link
              to={chapterLink(previous.id)}
              className={`flex items-center gap-2 rounded-xl border border-line bg-panel px-3 py-3 hover:border-muted focus-visible:outline-2 focus-visible:outline-accent sm:px-4 ${next ? "" : "col-span-2"}`}
            >
              <ChevronLeft size={16} className="shrink-0 text-muted" aria-hidden="true" />
              <span className="flex min-w-0 flex-col">
                <span className="text-xs text-muted">Previous {noun}</span>
                <span className="line-clamp-2 text-[13px] font-semibold leading-snug sm:text-sm">{previous.short}</span>
              </span>
            </Link>
          )}
          {next && (
            <Link
              to={chapterLink(next.id)}
              className={`flex items-center justify-end gap-2 rounded-xl border border-line bg-panel px-3 py-3 text-right hover:border-muted focus-visible:outline-2 focus-visible:outline-accent sm:px-4 ${previous ? "" : "col-span-2"}`}
            >
              <span className="flex min-w-0 flex-col">
                <span className="text-xs text-muted">Next {noun}</span>
                <span className="line-clamp-2 text-[13px] font-semibold leading-snug sm:text-sm">{next.short}</span>
              </span>
              <ChevronRight size={16} className="shrink-0 text-muted" aria-hidden="true" />
            </Link>
          )}
        </nav>
      )}

      {questions.data && (
        <Link
          to={`/skills/practice/${partId}`}
          className="flex items-center justify-between gap-3 rounded-xl border border-line bg-panel px-4 py-4 hover:border-muted focus-visible:outline-2 focus-visible:outline-accent"
        >
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold">Practice: {questions.data.items.length} questions</span>
            <span className="text-xs text-muted">
              Answer each aloud in your own words, then type it. Done {done} of {questions.data.items.length}.
            </span>
          </div>
          <ChevronRight size={18} className="shrink-0 text-muted" aria-hidden="true" />
        </Link>
      )}
      </div>
      </div>
      <BackToTop />
    </div>
  );
}
