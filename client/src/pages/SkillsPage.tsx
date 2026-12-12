import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarClock, CloudOff, Compass, GraduationCap, LockOpen, Maximize } from "lucide-react";

import DailyPlanModal from "../components/skills/DailyPlanModal";
import SkillsGuideModal from "../components/skills/SkillsGuideModal";
import ProjectsSection from "../components/skills/ProjectsSection";
import SkillPanel from "../components/skills/SkillPanel";
import SectionHeader from "../components/skills/SectionHeader";
import SkillRow from "../components/skills/SkillRow";
import BackToTop from "../components/ui/BackToTop";
import Button from "../components/ui/Button";
import ConfirmModal from "../components/ui/ConfirmModal";
import { HeaderAction, HeaderTitleAction, usePageTitle, useSkillsFullScreen } from "../context/PageHeaderContext";
import { useToast } from "../context/ToastContext";
import { useNow } from "../hooks/useNow";
import { api, errorMessage } from "../lib/api";
import { PROJECT_SECTIONS, TIER_DETAILS, TIER_LABELS, TIERS } from "../lib/roadmap";
import type { Roadmap } from "../lib/types";
import CenteredCard from "../components/ui/CenteredCard";

// grey blocks while the roadmap loads
function Skeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading skills" className="mx-auto flex max-w-250 flex-col gap-7">
      {[4, 3, 2].map((rows) => (
        <div key={rows} className="flex flex-col gap-2">
          <div className="h-3 w-22 animate-pulse rounded bg-muted/15" />
          <div className="divide-y divide-line rounded-xl border border-line bg-panel">
            {Array.from({ length: rows }, (_, index) => (
              <div key={index} className="flex items-center gap-3 p-4">
                <div className="h-5 w-5 animate-pulse rounded-full bg-muted/15" />
                <div className="flex flex-1 flex-col gap-2">
                  <div className="h-3 w-1/2 max-w-60 animate-pulse rounded bg-muted/15" />
                  <div className="h-2 w-1/4 max-w-30 animate-pulse rounded bg-muted/15" />
                </div>
                <div className="h-5.5 w-28 animate-pulse rounded-md bg-muted/15" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// The Skills page: the skills in three tiers (each opens to its topics and level cards), and the project parts.
export default function SkillsPage() {
  usePageTitle("Skills");
  const { skillsFullScreen, setSkillsFullScreen } = useSkillsFullScreen();
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const now = useNow();

  const roadmap = useQuery({ queryKey: ["roadmap"], queryFn: () => api.get<Roadmap>("/roadmap") });

  // coming back from a part (the back link says #castwise, #dsa ...): the page opens at that section, not at the top
  const { hash } = useLocation();
  useEffect(() => {
    if (hash && roadmap.isSuccess) document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
  }, [hash, roadmap.isSuccess]);

  // the section that is open (an accordion: one at a time; null = all closed, which is how the page starts).
  // Coming back from a part opens its own section (the hash), so the page can scroll to it.
  const [openSection, setOpenSection] = useState<string | null>(() => hash.slice(1) || null);
  const toggleSection = (id: string) => setOpenSection(openSection === id ? null : id);

  // the skill that is open (null = all closed)
  const [openId, setOpenId] = useState<string | null>(null);
  const [planOpen, setPlanOpen] = useState(false); // the Daily plan window
  const [guideOpen, setGuideOpen] = useState(false);
  const [studyOpen, setStudyOpen] = useState(false);
  const [unlockId, setUnlockId] = useState<string | null>(null);

  // every change answers with the new roadmap, which replaces the cached one
  function keepAnswer(answer: Roadmap) {
    queryClient.setQueryData(["roadmap"], answer);
  }

  const tick = useMutation({
    mutationFn: ({ topicId, done }: { topicId: string; done: boolean }) =>
      api.patch<Roadmap>(`/roadmap/topics/${topicId}`, { done }),
    onSuccess: keepAnswer,
    onError: (error) => showToast(errorMessage(error), "error"),
  });

  const resource = useMutation({
    mutationFn: ({ topicId, text }: { topicId: string; text: string }) =>
      api.patch<Roadmap>(`/roadmap/topics/${topicId}`, { resource: text }),
    onSuccess: (answer) => {
      keepAnswer(answer);
      showToast("Saved");
    },
  });

  const unlock = useMutation({
    mutationFn: (skillId: string) => api.post<Roadmap>(`/roadmap/skills/${skillId}/unlock`),
    onSuccess: (answer, skillId) => {
      keepAnswer(answer);
      setUnlockId(null);
      setOpenId(skillId);
    },
  });

  if (roadmap.isPending) return <Skeleton />;

  if (roadmap.isError) {
    return (
      <CenteredCard
        icon={CloudOff}
        tone="bad"
        title="Couldn't load your skills"
        message="Check your connection, then try again."
        actionLabel="Try again"
        onAction={() => roadmap.refetch()}
      />
    );
  }

  const { skills, projects } = roadmap.data;

  if (skills.length === 0) {
    return (
      <div className="mx-auto mt-8 flex max-w-100 flex-col items-center gap-3 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-panel text-muted">
          <GraduationCap size={24} aria-hidden="true" />
        </div>
        <h2 className="text-base font-semibold">No skills yet</h2>
        <p className="text-sm text-muted">Skills will appear here once they are added.</p>
      </div>
    );
  }

  const expandedId = openId;
  const unlockSkillIndex = skills.findIndex((skill) => skill.id === unlockId);
  const unlockTarget = unlockSkillIndex >= 0 ? skills[unlockSkillIndex] : null;
  const unlockPrevious = unlockSkillIndex > 0 ? skills[unlockSkillIndex - 1] : null;

  function closeGuide() {
    setGuideOpen(false);
    document.querySelector<HTMLButtonElement>("[data-skills-roadmap]")?.focus();
  }

  function closeStudy() {
    setStudyOpen(false);
    document.querySelector<HTMLButtonElement>("[data-study-guide]")?.focus();
  }

  async function enterFullScreen() {
    if (!document.fullscreenEnabled || !document.documentElement.requestFullscreen) {
      showToast("Full screen is not supported in this browser.", "error");
      return;
    }
    try {
      // Request real browser full screen directly from this button's user gesture.
      await document.documentElement.requestFullscreen({ navigationUI: "hide" });
      setSkillsFullScreen(true);
    } catch {
      showToast("Could not enter full screen. Please try again.", "error");
    }
  }

  return (
    <div className={`mx-auto flex flex-col gap-3 ${skillsFullScreen ? "w-full" : "max-w-250"}`}>
      <HeaderTitleAction>
      <Button data-study-guide variant="secondary" aria-label="Study and notes guide" title="How to study and take notes"
        className="h-8 w-8 !rounded-full !p-0 text-base lg:fixed lg:right-6 lg:top-20 lg:z-20 lg:h-10 lg:w-10 lg:text-lg lg:shadow-lg" onClick={() => setStudyOpen(true)}>
        <span aria-hidden="true">?</span>
      </Button>
      </HeaderTitleAction>
      <HeaderAction>
        <Button data-skills-fullscreen size="sm" variant="secondary" aria-label="Full screen" title="Full screen" className="max-lg:h-8 max-lg:w-8 max-lg:!p-0" onClick={() => { void enterFullScreen(); }}>
          <Maximize size={16} aria-hidden="true" />
          <span className="hidden lg:inline">Full screen</span>
        </Button>
        <Button size="sm" variant="secondary" aria-label="Daily plan" title="Daily plan" className="max-lg:h-8 max-lg:w-8 max-lg:!p-0" onClick={() => setPlanOpen(true)}>
          <CalendarClock size={16} aria-hidden="true" />
          <span className="hidden lg:inline">Daily plan</span>
        </Button>
        <Button data-skills-roadmap size="sm" variant="secondary" aria-label="Roadmap" title="How to use Skills" className="max-lg:h-8 max-lg:w-8 max-lg:!p-0" onClick={() => setGuideOpen(true)}>
          <Compass size={16} aria-hidden="true" />
          <span className="hidden lg:inline">Roadmap</span>
        </Button>
      </HeaderAction>

      {planOpen && <DailyPlanModal onClose={() => setPlanOpen(false)} />}
      {guideOpen && <SkillsGuideModal kind="roadmap" onClose={closeGuide} />}
      {studyOpen && <SkillsGuideModal kind="study" onClose={closeStudy} />}

      {TIERS.map((tier) => {
        const inTier = skills.filter((skill) => skill.tier === tier);
        if (inTier.length === 0) return null;

        const tierOpen = openSection === tier;

        return (
          <section key={tier} id={tier} className="flex scroll-mt-4 flex-col gap-2">
            <SectionHeader
              title={TIER_LABELS[tier]}
              icon={TIER_DETAILS[tier].icon}
              description={TIER_DETAILS[tier].description}
              mobileDescription={TIER_DETAILS[tier].mobileDescription}
              progress={{ done: inTier.reduce((sum, skill) => sum + skill.topicsDone, 0), total: inTier.reduce((sum, skill) => sum + skill.topicsTotal, 0) }}
              count={`${inTier.length} ${inTier.length === 1 ? "skill" : "skills"}`}
              open={tierOpen}
              onToggle={() => toggleSection(tier)}
            />

            {tierOpen && <div className="mx-2 divide-y divide-line overflow-hidden rounded-xl border border-line bg-panel md:mx-4">
              {inTier.map((skill) => {
                const previous = skills[skill.order - 2];
                return (
                  <div key={skill.id}>
                    <SkillRow
                      skill={skill}
                      expanded={expandedId === skill.id}
                      now={now}
                      onToggle={() => setOpenId(expandedId === skill.id ? null : skill.id)}
                      onUnlock={() => setUnlockId(skill.id)}
                    />
                    {expandedId === skill.id && (
                      <SkillPanel
                        skill={skill}
                        previousName={previous?.name ?? ""}
                        now={now}
                        onUnlock={() => setUnlockId(skill.id)}
                        onTick={(topicId, done) => tick.mutate({ topicId, done })}
                        onSaveResource={async (topicId, text) => {
                          await resource.mutateAsync({ topicId, text });
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>}
          </section>
        );
      })}

      {/* the sections after the skills: their content comes later; no tests, and he codes in his own editor */}
      {PROJECT_SECTIONS.map((section) => (
        <ProjectsSection
          key={section.group}
          id={section.group}
          title={section.title}
          icon={section.icon}
          note={section.note}
          mobileNote={section.mobileNote}
          projects={projects.filter((project) => project.group === section.group)}
          open={openSection === section.group}
          onToggle={() => toggleSection(section.group)}
        />
      ))}
      <BackToTop />

      {unlockTarget && unlockPrevious && (
        <ConfirmModal
          title={`Open ${unlockTarget.name} without finishing ${unlockPrevious.name}?`}
          message="The levels you have not passed will be marked as skipped."
          confirmLabel="Unlock anyway"
          icon={LockOpen}
          tone="primary"
          busy={unlock.isPending}
          error={unlock.error ? errorMessage(unlock.error) : ""}
          onConfirm={() => unlock.mutate(unlockTarget.id)}
          onClose={() => {
            unlock.reset();
            setUnlockId(null);
          }}
        />
      )}
    </div>
  );
}
