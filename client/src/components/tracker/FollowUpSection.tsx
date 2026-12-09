import { useState } from "react";
import { Trash2 } from "lucide-react";

import { isDue, istDateKey } from "../../lib/dates";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Panel from "../ui/Panel";

interface FollowUpSectionProps {
  followUpDate?: string; // the saved date, if there is one
  busy: boolean; // true while a change is saved
  onSave: (date: string | null) => void; // a day like 2026-11-25, or null to clear it
}

// The day to follow up on an application: a date field with Save and Clear.
// The page gives this a key of the saved date, so it starts again after a save.
export default function FollowUpSection({ followUpDate, busy, onSave }: FollowUpSectionProps) {
  const saved = followUpDate ? istDateKey(followUpDate) : "";
  const [date, setDate] = useState(saved);

  return (
    <Panel
      title="Follow-up"
      action={isDue(followUpDate) && <span className="rounded-full bg-warn/15 px-2 py-0.5 text-xs font-medium text-warn">Due now</span>}
    >
      <p className="text-sm text-muted">
        Set a reminder date. You will see it as Due now when the day comes.
      </p>

      <div className="flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <Input label="Follow-up date" type="date" className="min-w-0" value={date} onChange={(event) => setDate(event.target.value)} />
        </div>
        <div className="flex shrink-0 gap-2">
          <Button loading={busy} disabled={!date || date === saved} onClick={() => onSave(date)}>
            Save
          </Button>
          {saved && (
            <Button variant="secondary" aria-label="Clear follow-up date" title="Clear follow-up date" className="!px-2.5" disabled={busy} onClick={() => onSave(null)}>
              <Trash2 size={16} aria-hidden="true" />
            </Button>
          )}
        </div>
      </div>
    </Panel>
  );
}
