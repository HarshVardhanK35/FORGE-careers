import { useState } from "react";
import { BookOpen } from "lucide-react";

import CodeBlock from "../test/CodeBlock";
import Button from "../ui/Button";
import Modal from "../ui/Modal";
import type { PracticeHint } from "../../lib/types";

// "7-step framework": a button in the header of a design that opens the answer framework in a window, so it never
// covers the list. The same seven steps are the Plan tab of every design.
export default function FrameworkButton({ hint }: { hint: PracticeHint }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
        <BookOpen size={14} aria-hidden="true" />
        7-step framework
      </Button>

      {open && (
        <Modal title={hint.title} wide onClose={() => setOpen(false)}>
          <div className="flex flex-col gap-5 overflow-y-auto px-5 py-4">
            <section className="flex flex-col gap-1.5">
              <h3 className="text-sm font-semibold">A good answer always has</h3>
              <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-muted">
                {hint.alwaysHas.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            <section className="flex flex-col gap-1.5">
              <h3 className="text-sm font-semibold">The seven steps, in order</h3>
              <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-sm text-muted">
                {hint.steps.map((step) => {
                  const text = step.replace(/^\d+\.\s+/, "");
                  const lead = text.match(/^([A-Za-z][A-Za-z\- ]{1,30}):\s(.*)$/);
                  return (
                    <li key={step}>
                      {lead ? (
                        <>
                          <strong className="font-medium text-fg">{lead[1]}:</strong> {lead[2]}
                        </>
                      ) : (
                        text
                      )}
                    </li>
                  );
                })}
              </ol>
            </section>

            <CodeBlock code={hint.timeSplit} label="Time in a 45-minute round" lineNumbers={false} />

            <section className="flex flex-col gap-1.5">
              <h3 className="text-sm font-semibold">Tips</h3>
              <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-muted">
                {hint.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </section>
          </div>
        </Modal>
      )}
    </>
  );
}
