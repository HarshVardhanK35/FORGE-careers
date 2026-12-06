import type { ElementType, ReactNode } from "react";

// A titled box: a small grey title (with an optional action at the far right) and the content under it. Used on the Home page and in the
// sections of an application. `as` is the heading level (h3 by default); `compact` makes the gap between the parts a little smaller.
export default function Panel({
  title,
  action,
  titleSuffix,
  as: Heading = "h3",
  compact = false,
  className = "",
  children,
}: {
  title: string;
  action?: ReactNode;
  titleSuffix?: ReactNode;
  as?: ElementType;
  compact?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const heading = <Heading className="text-xs font-semibold uppercase tracking-wide text-muted">{title}</Heading>;
  return (
    <section aria-label={title} className={`flex flex-col ${compact ? "gap-3" : "gap-4"} rounded-xl border border-line bg-panel p-4 ${className}`}>
      {action ? (
        <div className="flex items-center justify-between gap-3">
          {titleSuffix ? <div className="flex min-w-0 items-center gap-2">{heading}{titleSuffix}</div> : heading}
          {action}
        </div>
      ) : (
        heading
      )}
      {children}
    </section>
  );
}
