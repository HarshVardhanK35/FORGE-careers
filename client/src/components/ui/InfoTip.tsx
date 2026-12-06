import { useEffect, useId, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { Info } from "lucide-react";

const BUBBLE_WIDTH = 256;
const MARGIN = 8; // the least distance between the bubble and the edge of the screen

interface Position {
  left: number;
  width: number;
  // where the little arrow sits inside the bubble
  arrowLeft: number;
  // the bubble goes above the icon when there is no room below it
  above: boolean;
  top: number;
  bottom: number;
}

// An info icon or a dotted-underlined label opens an explanation. Click outside, Escape or scroll to close it.
export default function InfoTip({ label, text, children }: { label: string; text: string; children?: ReactNode }) {
  const id = useId();
  const [position, setPosition] = useState<Position | null>(null);

  // the bubble would no longer sit next to its icon after a scroll or a resize, so it closes
  useEffect(() => {
    if (!position) return;

    const close = () => setPosition(null);
    const closeOutside = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (document.getElementById(`${id}-trigger`)?.contains(target) || document.getElementById(id)?.contains(target)) return;
      close();
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    document.addEventListener("pointerdown", closeOutside, true);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
      document.removeEventListener("pointerdown", closeOutside, true);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [id, position]);

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    if (position) {
      setPosition(null);
      return;
    }

    // measure where the icon is, then place the bubble next to it and keep it on the screen
    const rect = event.currentTarget.getBoundingClientRect();
    const width = Math.min(BUBBLE_WIDTH, window.innerWidth - MARGIN * 2);
    const center = rect.left + rect.width / 2;
    const left = Math.min(Math.max(center - width / 2, MARGIN), window.innerWidth - width - MARGIN);

    setPosition({
      left,
      width,
      arrowLeft: center - left,
      above: rect.bottom > window.innerHeight - 180,
      top: rect.bottom + 10,
      bottom: window.innerHeight - rect.top + 10,
    });
  }

  return (
    <>
      <button
        id={`${id}-trigger`}
        type="button"
        aria-label={label}
        aria-expanded={position !== null}
        aria-controls={id}
        aria-describedby={position ? id : undefined}
        onClick={toggle}
        onKeyDown={(event) => {
          // Escape closes the bubble only, not a box around it
          if (event.key === "Escape" && position) {
            event.stopPropagation();
            setPosition(null);
          }
        }}
        className={`shrink-0 rounded text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-accent ${children ? "text-left underline decoration-dotted underline-offset-4" : ""}`}
      >
        {children ?? <Info size={14} aria-hidden="true" />}
      </button>

      {position && (
          <div
            id={id}
            role="tooltip"
            style={{
              left: position.left,
              width: position.width,
              ...(position.above ? { bottom: position.bottom } : { top: position.top }),
            }}
            className="pointer-events-none fixed z-[61] rounded-lg bg-line px-3 py-2 text-xs leading-relaxed text-fg shadow-lg"
          >
            {text}
            {/* the arrow: a small square turned into a diamond, half hidden behind the bubble */}
            <span
              aria-hidden="true"
              style={{ left: position.arrowLeft - 5, ...(position.above ? { bottom: -5 } : { top: -5 }) }}
              className="absolute h-2.5 w-2.5 rotate-45 bg-line"
            />
          </div>
      )}
    </>
  );
}
