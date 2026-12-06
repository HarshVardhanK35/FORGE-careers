import { useState } from "react";
import { Search } from "lucide-react";
import SearchField from "../ui/SearchField";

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
          <SearchField value={value} onChange={onChange} label="Search by company" maxLength={MAX_SEARCH} autoFocus clearLabel="Close the search" onClear={() => setSearching(false)} />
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
