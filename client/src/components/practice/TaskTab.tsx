import type { PracticeItemDetail } from "../../lib/types";

function Block({ title, points, ordered = false }: { title: string; points: string[]; ordered?: boolean }) {
  if (points.length === 0) return null;
  const List = ordered ? "ol" : "ul";
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold">{title}</h3>
      <List className={`flex flex-col gap-1.5 pl-5 text-sm text-muted ${ordered ? "list-decimal" : "list-disc"}`}>
        {points.map((point, index) => (
          <li key={index}>{point}</li>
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
      <p className="text-sm text-muted">Build it in this order. Code it in your own editor, then explain it in the next tab.</p>
      <Block title="The steps" points={item.plan} ordered />
    </div>
  );
}
