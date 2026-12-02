import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

// The way back from a page, kept at the top of the scrolling area so it is still there after the reader has scrolled a long way down.
// `phoneOnly`: the list is on the left on a desktop, so the link is needed on a phone only.
// `muted`: the quieter grey style that the jobs, resumes and tracker pages use; the default is the accent colour.
// `inline`: not kept at the top; for a link that sits inside something that already stays in view (the side navigation).
// `pane`: the link sits in a pane that scrolls by itself on a wide screen (the list beside a task), not in the main area.
// The main area has padding (16 px on a phone, 32 px on a wide screen). A link that sticks at `top: 0` would stick below that padding and
// let the text scroll through the strip above it, so the band reaches up into the padding (a negative offset, with the same padding inside).
// `className`: extra classes for the wrapper (for example `lg:hidden` when a wide screen shows the link elsewhere).
export default function BackLink({
  to,
  children,
  phoneOnly = false,
  muted = false,
  inline = false,
  pane = false,
  className = "",
}: {
  to: string;
  children: ReactNode;
  phoneOnly?: boolean;
  muted?: boolean;
  inline?: boolean;
  pane?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${
        inline
          ? "shrink-0 pb-3"
          : `sticky z-20 bg-canvas pb-2 ${pane ? "-top-4 -mt-4 pt-4 md:top-0 md:mt-0 md:pt-0" : "-top-4 -mt-4 pt-4 md:-top-8 md:-mt-8 md:pt-8"}`
      } ${phoneOnly ? "md:hidden" : ""} ${className}`}>
      <Link
        to={to}
        className={`inline-flex w-fit items-center gap-1.5 hover:underline focus-visible:outline-2 focus-visible:outline-accent ${
          muted ? "text-sm text-muted hover:text-fg hover:no-underline" : "text-xs text-accent"
        }`}
      >
        <ArrowLeft size={14} aria-hidden="true" />
        {children}
      </Link>
    </div>
  );
}
