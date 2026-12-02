import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

export interface OnThisPageItem {
  id: string; // the id of the section on the page
  label: string;
  to?: string; // a chapter: the address of its own page (when left out, the item scrolls to a section of this page)
}

// Scroll-spy: the id of the section being read. A section counts as "being read" while its top part is in the upper part of the
// window; the first such section in the order of the page wins. Before anything is reached, the first section is active.
export function useActiveSection(ids: string[]): string {
  const [activeId, setActiveId] = useState(ids[0] ?? "");
  const key = ids.join("|"); // the ids as text, so a new array on every render does not restart the observer

  useEffect(() => {
    const list = key === "" ? [] : key.split("|");
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const first = list.find((id) => visible.has(id));
        if (first) setActiveId(first);
      },
      // a section is active while it crosses the band between 80px from the top and 35% of the window height
      { rootMargin: "-80px 0px -65% 0px" }
    );
    for (const id of list) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [key]);

  return activeId;
}

const desktopItemClass = (active: boolean) =>
  `block border-l-2 px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-accent ${
    active ? "border-accent bg-panel font-medium text-fg" : "border-transparent text-muted hover:text-fg"
  }`;

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// The side navigation of a long page ("On this page"): a link for each section, the one being read is marked.
// A desktop shows it beside the text and keeps it in view; a phone has no room, so it is a closed list at the top.
export default function OnThisPage({ items, activeId, title = "On this page" }: { items: OnThisPageItem[]; activeId: string; title?: string }) {
  const activeLabel = items.find((item) => item.id === activeId)?.label;
  return (
    <>
      <nav aria-label={title} className="sticky top-4 hidden w-56 shrink-0 self-start lg:block">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">{title}</h2>
        <ul className="flex flex-col gap-1">
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <li key={item.id}>
                {item.to ? (
                  <Link to={item.to} aria-current={active ? "page" : undefined} className={`${desktopItemClass(active)}`}>
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={`#${item.id}`}
                    aria-current={active ? "location" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      goTo(item.id);
                    }}
                    className={desktopItemClass(active)}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <details className="rounded-xl border border-line bg-panel px-4 py-3 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium focus-visible:outline-2 focus-visible:outline-accent">
          <span className="flex min-w-0 flex-col">
            {title}
            {activeLabel && items.some((item) => item.to) && <span className="truncate text-xs font-normal text-muted">{activeLabel}</span>}
          </span>
          <ChevronDown size={16} className="shrink-0 text-muted" aria-hidden="true" />
        </summary>
        <ul className="mt-2 flex flex-col">
          {items.map((item) => (
            <li key={item.id}>
              {item.to ? (
                <Link to={item.to} className={`block py-2 text-sm ${item.id === activeId ? "font-medium text-fg" : "text-muted hover:text-fg"}`}>
                  {item.label}
                </Link>
              ) : (
                <a
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    goTo(item.id);
                  }}
                  className="block py-2 text-sm text-muted hover:text-fg"
                >
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </details>
    </>
  );
}
