import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

export interface OnThisPageItem {
  id: string; // the id of the section on the page
  label: string;
  to?: string; // a chapter: the address of its own page (when left out, the item scrolls to a section of this page)
  group?: string; // the module it belongs to; when the items have groups, the list is an accordion of modules
  tag?: string; // a small note after the label (for a lesson that is read later: "deeper")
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

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const desktopItemClass = (active: boolean) =>
  `block border-l-2 px-3 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-accent ${
    active ? "border-accent bg-panel font-medium text-fg" : "border-transparent text-muted hover:text-fg"
  }`;

const phoneItemClass = (active: boolean) => `block py-2 text-sm ${active ? "font-medium text-fg" : "text-muted hover:text-fg"}`;

// One entry of the list: a link to another page (a chapter) or a scroll to a section of this page.
function ItemLink({ item, active, phone, indent = false, onPick }: { item: OnThisPageItem; active: boolean; phone: boolean; indent?: boolean; onPick?: () => void }) {
  // a lesson under a module heading is indented to start under the heading's text
  const className = `${phone ? phoneItemClass(active) : desktopItemClass(active)} ${phone && indent ? "pl-4 pr-2" : ""}`;
  if (item.to) {
    return (
      <Link to={item.to} aria-current={active ? "page" : undefined} className={className} onClick={onPick}>
        {item.label}
      {item.tag && <span className="ml-1.5 text-[10px] font-normal uppercase tracking-wide text-muted">{item.tag}</span>}
      </Link>
    );
  }
  return (
    <a
      href={`#${item.id}`}
      aria-current={active ? "location" : undefined}
      onClick={(event) => {
        event.preventDefault();
        onPick?.();
        // the list closes first and the page moves up, so the scroll waits a moment
        if (onPick) setTimeout(() => goTo(item.id), 60);
        else goTo(item.id);
      }}
      className={className}
    >
      {item.label}
      {item.tag && <span className="ml-1.5 text-[10px] font-normal uppercase tracking-wide text-muted">{item.tag}</span>}
    </a>
  );
}

// The list: flat when the items have no groups, otherwise an accordion of modules where opening one closes the others.
// The module of the lesson being read is open; reading another module's lesson opens that module instead.
function NavList({ items, activeId, phone, onPick }: { items: OnThisPageItem[]; activeId: string; phone: boolean; onPick?: () => void }) {
  const activeGroup = items.find((item) => item.id === activeId)?.group ?? null;
  const [open, setOpen] = useState<string | null>(activeGroup);

  useEffect(() => {
    setOpen(activeGroup);
  }, [activeGroup]);

  if (!items.some((item) => item.group)) {
    return (
      <ul className={`flex flex-col ${phone ? "" : "gap-1 overflow-y-auto"}`}>
        {items.map((item) => (
          <li key={item.id}>
            <ItemLink item={item} active={item.id === activeId} phone={phone} onPick={onPick} />
          </li>
        ))}
      </ul>
    );
  }

  // the modules, in the order they first appear
  const groups: { name: string; items: OnThisPageItem[] }[] = [];
  for (const item of items) {
    const name = item.group ?? "";
    const last = groups[groups.length - 1];
    if (last && last.name === name) last.items.push(item);
    else groups.push({ name, items: [item] });
  }

  return (
    <ul className={`flex flex-col gap-1 ${phone ? "" : "overflow-y-auto"}`}>
      {groups.map((group, index) => {
        const isOpen = open === group.name;
        const current = group.name === activeGroup;
        const panelId = `${phone ? "phone" : "wide"}-module-${index}`;
        return (
          <li key={group.name} className="flex flex-col">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : group.name)}
              className={`flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm font-semibold hover:bg-panel focus-visible:outline-2 focus-visible:outline-accent ${
                current ? "text-fg" : "text-muted"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2">
                <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${current ? "bg-accent" : "bg-transparent"}`} />
                <span>{group.name}</span>
              </span>
              <ChevronDown size={14} aria-hidden="true" className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>
            {isOpen && (
              <ul id={panelId} className="ml-[26px] flex flex-col border-l border-line">
                {group.items.map((item) => (
                  <li key={item.id}>
                    <ItemLink item={item} active={item.id === activeId} phone={phone} indent onPick={onPick} />
                  </li>
                ))}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}

// The side navigation of a long page ("On this page"): a link for each section, the one being read is marked.
// A desktop shows it beside the text and keeps it in view; a phone has no room, so it is a closed list at the top.
export default function OnThisPage({ items, activeId, title = "On this page", back }: { items: OnThisPageItem[]; activeId: string; title?: string; back?: ReactNode }) {
  const activeLabel = items.find((item) => item.id === activeId)?.label;
  const [phoneOpen, setPhoneOpen] = useState(false); // the list on a phone closes by itself when something is chosen
  return (
    <>
      <nav aria-label={title} className="sticky top-4 hidden max-h-[calc(100dvh-5rem)] w-60 shrink-0 flex-col self-start lg:flex xl:w-72">
        {/* on a wide screen the way back sits in this panel, so it never covers the list */}
        {back}
        <h2 className="mb-3 shrink-0 text-xs font-semibold uppercase tracking-wide text-muted">{title}</h2>
        <NavList items={items} activeId={activeId} phone={false} />
      </nav>

      <details open={phoneOpen} onToggle={(event) => setPhoneOpen(event.currentTarget.open)} className="rounded-xl border border-line bg-panel px-4 py-3 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium focus-visible:outline-2 focus-visible:outline-accent">
          <span className="flex min-w-0 flex-col">
            {title}
            {activeLabel && items.some((item) => item.to) && <span className="truncate text-xs font-normal text-muted">{activeLabel}</span>}
          </span>
          <ChevronDown size={16} className="shrink-0 text-muted" aria-hidden="true" />
        </summary>
        <div className="mt-2">
          <NavList items={items} activeId={activeId} phone onPick={() => setPhoneOpen(false)} />
        </div>
      </details>
    </>
  );
}
