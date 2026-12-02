import { isDesign, isTalk } from "../../lib/practice";
import type { PracticeItemDetail } from "../../lib/types";

// a step of a design starts with its number and name ("1. Clarify: ..."): the list shows the number, so it is removed here
function stepText(point: string, boldName: boolean) {
  const text = point.replace(/^\d+\.\s+/, "");
  const lead = boldName ? text.match(/^([A-Za-z][A-Za-z\- ]{1,30}):\s(.*)$/) : null;
  if (!lead) return text;
  return (
    <>
      <strong className="font-medium text-fg">{lead[1]}:</strong> {lead[2]}
    </>
  );
}

function Block({ title, points, ordered = false, boldName = false }: { title: string; points: string[]; ordered?: boolean; boldName?: boolean }) {
  if (points.length === 0) return null;
  const List = ordered ? "ol" : "ul";
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold">{title}</h3>
      <List className={`flex flex-col gap-1.5 pl-5 text-sm text-muted ${ordered ? "list-decimal" : "list-disc"}`}>
        {points.map((point, index) => (
          <li key={index}>{ordered ? stepText(point, boldName) : point}</li>
        ))}
      </List>
    </section>
  );
}

// "Task": what the interviewer says, what must be in it to pass, and what would impress.
export default function TaskTab({ item }: { item: PracticeItemDetail }) {
  return (
    <div className="flex flex-col gap-6">
      <Block title="What the interviewer says" points={item.requirements} />
      <Block title="Must have" points={item.mustHave} />
      <Block title="Nice to have" points={item.niceToHave} />
    </div>
  );
}

// "Plan": the steps in the order to build it inside the time box.
export function PlanTab({ item }: { item: PracticeItemDetail }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-muted">
        {isTalk(item.partId)
          ? "Cover these points in this order, and say each one aloud. Then type your answer in the next tab."
          : isDesign(item.partId)
            ? "Answer in these seven steps, in this order, and say each step aloud. Then explain your design in the next tab."
            : "Build it in this order. Code it in your own editor, then explain it in the next tab."}
      </p>
      <Block title="The steps" points={item.plan} ordered boldName={isDesign(item.partId)} />
    </div>
  );
}
