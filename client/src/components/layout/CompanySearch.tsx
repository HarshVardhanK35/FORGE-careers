import { useState } from "react";
import { Search, X } from "lucide-react";

import SelectMenu from "../ui/SelectMenu";
import type { SelectOption } from "../ui/SelectMenu";

export const MAX_SEARCH = 50; // the same cap as the company name of a job

interface CompanySearchProps {
  value: string;
  onChange: (text: string) => void;
  summary: string; // the text on the left of the toolbar, for example "12 jobs"
  // an optional filter (the Tracker's stage): a small icon button beside the search icon
  filter?: { label: string; value: string; options: SelectOption[]; onChange: (value: string) => void; active: boolean };
}

// The top of the Jobs and Tracker lists, on every screen size. It stays at the top while the list scrolls.
// A row with the summary and small icon buttons (filter, search); the search icon opens a full-width search box (company
// name only) and the other icons are hidden while it is open; the X closes it and clears the text.
export default function CompanySearch({ value, onChange, summary, filter }: CompanySearchProps) {
  // the search box is open (a text that was typed keeps it open)
  const [searching, setSearching] = useState(false);
  const open = searching || value !== "";

  return (
    // sticky: on a phone the main area scrolls (16 px of padding, so the band reaches up into it); on a desktop this side scrolls
    <div className="sticky -top-4 z-10 -mt-4 bg-canvas pb-4 pt-4 md:top-0 md:mt-0 md:pt-0">
      <div>
        {open ? (
          <div className="relative">
            <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text"
              autoFocus
              aria-label="Search by company"
              value={value}
              maxLength={MAX_SEARCH}
              placeholder="Search by company"
              autoComplete="off"
              onChange={(event) => onChange(event.target.value)}
              className="h-9 w-full rounded-lg border border-accent bg-canvas pl-9 pr-10 text-sm text-fg placeholder:text-muted focus:outline-none"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2">
              <ClearButton
                label="Close the search"
                onClick={() => {
                  onChange("");
                  setSearching(false);
                }}
              />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-3">
            <span className="min-w-0 truncate text-sm text-muted">{summary}</span>
            <div className="flex items-center gap-2">
              {filter && (
                <SelectMenu
                  iconOnly
                  label={filter.label}
                  value={filter.value}
                  options={filter.options}
                  onChange={filter.onChange}
                  active={filter.active}
                />
              )}
              <button
                type="button"
                aria-label="Search by company"
                onClick={() => setSearching(true)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-muted hover:border-muted hover:text-fg focus:border-accent focus:outline-none"
              >
                <Search size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ClearButton({ onClick, label = "Close the search" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="rounded-md p-1 text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
    >
      <X size={16} aria-hidden="true" />
    </button>
  );
}
