import { useEffect, useState } from "react";

// Size paginated lists to the panel's available height instead of adding a scrollbar.
export function usePanelRows(rowHeight: number, fallback = 3) {
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  const [rows, setRows] = useState(fallback);
  useEffect(() => {
    if (!element) return;
    const measure = () => setRows(window.matchMedia("(min-width: 1024px)").matches
      ? Math.max(1, Math.floor((element.clientHeight + 8) / rowHeight)) : fallback);
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("resize", measure);
    measure();
    return () => { observer.disconnect(); window.removeEventListener("resize", measure); };
  }, [element, rowHeight, fallback]);
  return { rows, setElement };
}
