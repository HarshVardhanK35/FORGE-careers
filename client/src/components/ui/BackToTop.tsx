import { useEffect, useRef, useState } from "react";
import { ChevronUp } from "lucide-react";

const SHOW_AFTER_PX = 400; // the button appears after the reader has scrolled this far down
const MIN_SCROLLABLE_PX = 600; // only a box that really has a long way to scroll counts (not a code box or a small list)

// A round "^" button at the bottom right that takes the reader back to the top of a long page.
// The page itself may not be the thing that scrolls (the app shell or the right side of a split page is), so the button
// listens to every scroll on the page, remembers the long box that scrolled last, and scrolls that one back to the top.
// aboveBar: the page has a long action bar above the tabs on a phone (Add job), so the button sits higher.
// inPane: on a desktop the button sits at the bottom right of the scrolling list pane it is placed in (not at the corner of
// the screen), and it reacts only to the scroll of that pane. On a phone it stays at the corner of the screen.
export default function BackToTop({ aboveBar = false, inPane = false }: { aboveBar?: boolean; inPane?: boolean }) {
  const marker = useRef<HTMLSpanElement>(null);
  const [scroller, setScroller] = useState<Element | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll(event: Event) {
      const target = event.target instanceof Element ? event.target : document.scrollingElement;
      if (!target || target.scrollHeight - target.clientHeight < MIN_SCROLLABLE_PX) return;
      // a pane button ignores the scroll of any other box on a desktop (the right side); a phone has one scrolling box
      if (inPane && window.matchMedia("(min-width: 768px)").matches && !target.contains(marker.current)) return;
      setScroller(target);
      setVisible(target.scrollTop > SHOW_AFTER_PX);
    }
    // a scroll does not bubble, so the capture phase is used to hear the scroll of any box on the page
    document.addEventListener("scroll", onScroll, true);
    return () => document.removeEventListener("scroll", onScroll, true);
  }, [inPane]);

  return (
    <>
      <span ref={marker} hidden />
      {visible && (
        <button
          type="button"
          aria-label="Back to top"
          title="Back to top"
          onClick={() => scroller?.scrollTo({ top: 0, behavior: "smooth" })}
          className={`fixed ${aboveBar ? "bottom-36" : "bottom-20"} right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-panel text-muted shadow-lg hover:text-fg focus-visible:outline-2 focus-visible:outline-accent ${
            inPane ? "md:sticky md:bottom-4 md:right-auto md:mt-4 md:self-end" : "md:bottom-6 md:right-6"
          }`}
        >
          <ChevronUp size={22} strokeWidth={2.5} aria-hidden="true" />
        </button>
      )}
    </>
  );
}
