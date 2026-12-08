import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";

import Button from "../ui/Button";
import Modal from "../ui/Modal";
import { SKILLS_ROADMAP, STUDY_GUIDE } from "../../lib/skillsGuide";

export default function SkillsGuideModal({ kind, onClose }: { kind: "roadmap" | "study"; onClose: () => void }) {
  const pages = kind === "roadmap" ? SKILLS_ROADMAP : STUDY_GUIDE;
  const title = kind === "roadmap" ? "Your Skills roadmap" : "Study and notes guide";
  const headingId = `skills-${kind}-page`;
  const [page, setPage] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const step = pages[page];
  const lastPage = page === pages.length - 1;

  // Focus the new page title for keyboard/screen-reader users after each navigation.
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [page]);

  return (
    <Modal title={title} onClose={onClose} wide bodyClassName="flex min-h-0 flex-col !overflow-hidden !p-0">
      <div className="shrink-0 border-b border-line px-4 py-3 md:px-5">
        <div className="flex items-center justify-between gap-3 text-xs text-muted">
          <span className="flex items-center gap-2"><Compass size={14} aria-hidden="true" />{kind === "roadmap" ? "Skill by skill" : "Learn, recall, build"}</span>
          <span aria-live="polite" aria-atomic="true" className="shrink-0 tabular-nums">Page {page + 1} of {pages.length}</span>
        </div>
        <div aria-hidden="true" className="mt-3 flex gap-1.5">
          {pages.map((item, index) => (
            <span key={item.title} className={`h-1 flex-1 rounded-full ${index <= page ? "bg-accent" : "bg-line"}`} />
          ))}
        </div>
      </div>

      <section key={page} aria-labelledby={headingId} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 md:px-5 md:py-5">
        <h3 id={headingId} ref={heading} tabIndex={-1} className="text-lg font-semibold outline-none">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{step.introduction}</p>
        <ol className="mt-5 space-y-4">
          {step.items.map((item, index) => (
            <li key={item.title} className="flex gap-3">
              <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent">{index + 1}</span>
              <div className="min-w-0">
                <p className="text-sm font-medium">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        {step.example && <pre className="mt-5 whitespace-pre-wrap break-words rounded-lg border border-line bg-canvas p-3 text-xs leading-relaxed">{step.example}</pre>}
        <div className="mt-5 rounded-lg border border-accent/20 bg-accent/5 p-3">
          <p className="text-xs font-semibold text-accent">What to take away</p>
          <p className="mt-1 text-sm leading-relaxed">{step.takeaway}</p>
        </div>
      </section>

      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-line px-4 py-3 md:px-5">
        <Button variant="secondary" size="sm" disabled={page === 0} onClick={() => setPage(page - 1)}>
          <ArrowLeft size={14} aria-hidden="true" /> Back
        </Button>
        <Button size="sm" onClick={() => lastPage ? onClose() : setPage(page + 1)}>
          {lastPage ? "Done" : "Next"}{!lastPage && <ArrowRight size={14} aria-hidden="true" />}
        </Button>
      </div>
    </Modal>
  );
}
