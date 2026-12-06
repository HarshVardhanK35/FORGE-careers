import { useId } from "react";
import { Check, ChevronDown, ListFilter } from "lucide-react";

import Dropdown from "./Dropdown";
import InfoTip from "./InfoTip";

export interface SelectOption {
  value: string;
  label: string;
  tip?: string; // an (i) beside the option, with a short explanation
}

interface SelectMenuProps {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  // a small square button with a filter icon and no visible label (for a phone); the panel opens under it
  iconOnly?: boolean;
  // iconOnly: a dot on the icon when a filter is chosen
  active?: boolean;
  labelClassName?: string;
}

// A dropdown for choosing one option, in the same style as the account menu.
export default function SelectMenu({ label, value, options, onChange, iconOnly = false, active = false, labelClassName = "" }: SelectMenuProps) {
  const labelId = useId();
  const current = options.find((option) => option.value === value);

  return (
    <div className="flex flex-col gap-1.5">
      {!iconOnly && (
        <span id={labelId} className={`text-sm font-medium ${labelClassName}`}>
          {label}
        </span>
      )}

      <Dropdown
        align={iconOnly ? "right" : "left"}
        matchWidth={!iconOnly}
        renderTrigger={({ open, toggle }) =>
          iconOnly ? (
            <button
              type="button"
              aria-label={`${label}: ${current?.label ?? ""}`}
              aria-haspopup="listbox"
              aria-expanded={open}
              onClick={toggle}
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-muted hover:border-muted hover:text-fg focus:border-accent focus:outline-none"
            >
              <ListFilter size={18} aria-hidden="true" />
              {active && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" aria-hidden="true" />}
            </button>
          ) : (
            <button
              type="button"
              aria-labelledby={labelId}
              aria-haspopup="listbox"
              aria-expanded={open}
              onClick={toggle}
              className="flex w-full items-center justify-between gap-2 rounded-lg border border-line bg-canvas px-3 py-2 text-left text-sm text-fg hover:border-muted focus:border-accent focus:outline-none"
            >
              <span className="truncate">{current?.label}</span>
              <ChevronDown size={16} className="shrink-0 text-muted" />
            </button>
          )
        }
      >
        {(close) => (
          <div role="listbox" {...(iconOnly ? { "aria-label": label } : { "aria-labelledby": labelId })}>
            {options.map((option) => {
              const selected = option.value === value;
              return (
                <div
                  key={option.value}
                  className="flex items-center gap-1 rounded-md pr-2 hover:bg-line/40 focus-within:bg-line/40"
                >
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      onChange(option.value);
                      close();
                    }}
                    className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm text-fg focus-visible:outline-none"
                  >
                    <span>{option.label}</span>
                    {selected && <Check size={14} className="shrink-0 text-accent" />}
                  </button>
                  {option.tip && <InfoTip label={`About ${option.label}`} text={option.tip} />}
                </div>
              );
            })}
          </div>
        )}
      </Dropdown>
    </div>
  );
}
