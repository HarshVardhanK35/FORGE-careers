import type { ReactNode } from "react";

// One card of the profile page: a title and the fields under it. `id` names the title for screen readers.
export default function FormCard({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`title-${id}`} className="flex flex-col gap-5 rounded-xl border border-line bg-panel p-4 md:p-5">
      <h2 id={`title-${id}`} className="text-base font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}
