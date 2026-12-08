import { Monitor } from "lucide-react";

import Button from "../ui/Button";
import Modal from "../ui/Modal";

export default function InactivityPermissionModal({ onAllow, onClose }: {
  onAllow: () => void;
  onClose: () => void;
}) {
  return (
    <Modal title="Enable inactivity detection" onClose={onClose} compact>
      <div className="flex min-h-0 flex-col gap-4 overflow-y-auto overscroll-contain p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
            <Monitor size={20} aria-hidden="true" />
          </span>
          <h2 className="text-base font-semibold">Enable inactivity detection</h2>
        </div>
        <p className="text-sm leading-relaxed text-muted">
          Let FORGE verify work time while you use your device, including work in VS Code or other apps.
        </p>
        <p className="rounded-lg border border-line bg-canvas p-3 text-sm leading-relaxed text-muted">
          Only active, idle and screen-lock status is checked. FORGE does not read what you type or record your screen.
        </p>
        <div className="space-y-2 text-xs leading-relaxed text-muted">
          <p>Your browser may ask you to confirm. Choose how long it should remember your decision there.</p>
          <p>Time without inactivity detection is excluded from work. You can enable it later from Work time today.</p>
        </div>
      </div>
      <div className="flex shrink-0 justify-end gap-2 border-t border-line px-5 py-3">
        <Button variant="secondary" autoFocus className="max-md:flex-1" onClick={onClose}>Deny</Button>
        <Button className="max-md:flex-1" onClick={onAllow}>Allow</Button>
      </div>
    </Modal>
  );
}
