import { useEffect, useRef } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowLeft, BrainCircuit, Briefcase, FileText, LayoutDashboard, ListChecks, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { PageHeaderProvider, usePageHeaderState } from "../../context/PageHeaderContext";
import { ToastProvider, useToast } from "../../context/ToastContext";
import FitTitle from "../ui/FitTitle";
import SessionWarning from "../session/SessionWarning";
import AccountMenu from "./AccountMenu";
import AppliedTodayChip from "./AppliedTodayChip";
import Logo from "./Logo";
import Button from "../ui/Button";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

// the five main pages: the side bar on a desktop and the bottom tabs on a phone
const MAIN_ITEMS: NavItem[] = [
  { to: "/", label: "Home", icon: LayoutDashboard },
  { to: "/jobs", label: "Jobs", icon: Briefcase },
  { to: "/resumes", label: "Resumes", icon: FileText },
  { to: "/tracker", label: "Tracker", icon: ListChecks },
  { to: "/skills", label: "Skills", icon: BrainCircuit },
];

function sideClass({ isActive }: { isActive: boolean }) {
  const base = "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium";
  return isActive
    ? `${base} bg-accent/15 text-accent`
    : `${base} text-muted hover:bg-line/40 hover:text-fg`;
}

function tabClass({ isActive }: { isActive: boolean }) {
  const base = "flex flex-1 flex-col items-center gap-1 py-2 text-xs font-medium";
  return isActive ? `${base} text-accent` : `${base} text-muted`;
}

function Shell() {
  const { title, setActionSlot, setTitleActionSlot, skillsFullScreen, setSkillsFullScreen } = usePageHeaderState();
  const { pathname } = useLocation();
  const { showToast } = useToast();
  const fullScreen = skillsFullScreen && pathname === "/skills";
  const wasFullScreen = useRef(false);

  useEffect(() => {
    if (pathname === "/skills" || !skillsFullScreen) return;
    setSkillsFullScreen(false);
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => showToast("Press Esc to leave browser full screen.", "error"));
    }
  }, [pathname, skillsFullScreen, setSkillsFullScreen, showToast]);

  useEffect(() => {
    // Native Esc and browser controls can exit without an application button click.
    function syncFullScreen() {
      if (!document.fullscreenElement) setSkillsFullScreen(false);
    }
    document.addEventListener("fullscreenchange", syncFullScreen);
    return () => document.removeEventListener("fullscreenchange", syncFullScreen);
  }, [setSkillsFullScreen]);

  function exitFullScreen() {
    if (!document.fullscreenElement) {
      setSkillsFullScreen(false);
      return;
    }
    void document.exitFullscreen()
      .then(() => setSkillsFullScreen(false))
      .catch(() => showToast("Could not leave full screen. Press Esc to exit.", "error"));
  }

  useEffect(() => {
    if (fullScreen) document.querySelector<HTMLButtonElement>("[data-exit-skills-fullscreen]")?.focus({ preventScroll: true });
    else if (wasFullScreen.current) document.querySelector<HTMLButtonElement>("[data-skills-fullscreen]")?.focus({ preventScroll: true });
    wasFullScreen.current = fullScreen;
  }, [fullScreen]);

  useEffect(() => {
    if (!fullScreen) return;
    function exitOnEscape(event: KeyboardEvent) {
      // An open modal handles its own Escape; native browser exits are synced above.
      if (event.key !== "Escape" || document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      event.preventDefault();
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
      else setSkillsFullScreen(false);
    }
    document.addEventListener("keydown", exitOnEscape, true);
    return () => document.removeEventListener("keydown", exitOnEscape, true);
  }, [fullScreen, setSkillsFullScreen]);

  return (
    // h-dvh follows the visible height of a phone (the address bar and the keyboard change it); overflow-hidden keeps
    // the page itself from scrolling, only the main area scrolls
    <div className="flex h-dvh overflow-hidden">
      {/* desktop: the side bar */}
      <aside className={fullScreen ? "hidden" : "hidden w-56 flex-col border-r border-line bg-panel p-4 md:flex"}>
        <div className="px-3 pb-6 pt-2">
          <Logo sidebar />
        </div>

        <nav className="flex flex-1 flex-col gap-1">
          {MAIN_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === "/"} className={sideClass}>
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <NavLink to="/profile" className={sideClass}>
          <User size={18} />
          Profile
        </NavLink>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* the header, on a desktop and on a phone: the page title, then the chip,
            the page's main button and the account menu */}
        <header className={fullScreen ? "hidden" : `relative z-30 flex items-center border-b border-line bg-panel py-3 ${pathname === "/skills" ? "gap-1.5 px-3 sm:gap-2 md:px-6 lg:gap-3 lg:px-8" : "gap-3 px-4 md:px-8"}`}>
          <img src="/favicon.png" alt="" width={28} height={28} className={`h-7 w-7 shrink-0 rounded-md border border-line bg-white object-contain md:hidden ${pathname === "/skills" ? "max-[359px]:hidden" : ""}`} />
          <div className={`flex min-w-0 flex-1 items-center lg:gap-0 ${pathname === "/skills" ? "gap-1.5" : "gap-2"}`}>
            <FitTitle text={title} className="min-w-0 flex-1 font-semibold" />
            <div ref={fullScreen ? undefined : setTitleActionSlot} className="flex shrink-0 items-center" />
          </div>
          <div className={pathname === "/skills" ? "hidden lg:contents" : "contents"}><AppliedTodayChip /></div>
          {/* an empty box: a page fills it with <HeaderAction> */}
          <div ref={setActionSlot} className={`flex shrink-0 items-center ${pathname === "/skills" ? "gap-1.5 lg:gap-2" : "gap-2"}`} />
          <AccountMenu />
        </header>

        {fullScreen && <div className="relative z-30 flex shrink-0 items-center gap-3 border-b border-line bg-panel px-4 py-2 md:px-8">
          <Button data-exit-skills-fullscreen variant="secondary" size="sm" aria-label="Exit full screen" onClick={exitFullScreen}>
            <ArrowLeft size={16} aria-hidden="true" /> Back
          </Button>
          <span className="text-sm font-semibold">Skills</span>
          <div ref={fullScreen ? setTitleActionSlot : undefined} className="flex shrink-0 items-center" />
          <span className="ml-auto text-xs text-muted">Esc to exit</span>
        </div>}

        {/* relative: the hidden (sr-only) texts inside a page are absolutely positioned; without a positioned parent
            they escape this scroll area and make the whole document scroll, which shifts the shell up */}
        <main className={`relative min-h-0 flex-1 overflow-y-auto p-4 md:p-8 ${pathname === "/" ? "lg:p-4 [@media(min-width:1024px)_and_(max-height:700px)]:p-3" : ""}`}>
          <Outlet />
        </main>

        {/* phone: the bottom tabs */}
        <nav className={fullScreen ? "hidden" : "flex border-t border-line bg-panel md:hidden"}>
          {MAIN_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === "/"} className={tabClass}>
              <Icon size={20} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <SessionWarning />
    </div>
  );
}

export default function AppShell() {
  return (
    <PageHeaderProvider>
      <ToastProvider>
        <Shell />
      </ToastProvider>
    </PageHeaderProvider>
  );
}
