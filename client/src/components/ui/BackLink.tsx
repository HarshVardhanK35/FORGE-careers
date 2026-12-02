import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

// The way back from a page, kept at the top of the scrolling area so it is still there after the reader has scrolled a long way down.
// `phoneOnly`: the list is on the left on a desktop, so the link is needed on a phone only.
// `muted`: the quieter grey style that the jobs, resumes and tracker pages use; the default is the accent colour.
// `inline`: not kept at the top; for a link that sits inside something that already stays in view (the side navigation).
// `className`: extra classes for the wrapper (for example `lg:hidden` when a wide screen shows the link elsewhere).
export default function BackLink({
  to,
  children,
  phoneOnly = false,
  muted = false,
  inline = false,
  className = "",
}: {
  to: string;
  children: ReactNode;
  phoneOnly?: boolean;
  muted?: boolean;
  inline?: boolean;
  className?: string;
}) {
  return (
    <div className={`${inline ? "shrink-0 pb-3" : "sticky top-0 z-20 bg-canvas py-2"} ${phoneOnly ? "md:hidden" : ""} ${className}`}>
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
