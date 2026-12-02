import { Plus } from "lucide-react";

import { HeaderAction } from "../../context/PageHeaderContext";
import Button from "../ui/Button";
import MobileActionBar from "../ui/MobileActionBar";

// The main action of a list page ("Add job", "New version"): a button in the header on a desktop, and a long bar at the bottom
// on a phone. `showBar` is false while the list is empty, because the empty message has its own button.
export default function AddAction({ label, onClick, showBar }: { label: string; onClick: () => void; showBar: boolean }) {
  return (
    <>
      <HeaderAction>
        <div className="hidden md:block">
          <Button size="sm" onClick={onClick}>
            <Plus size={16} />
            {label}
          </Button>
        </div>
      </HeaderAction>
      {showBar && (
        <MobileActionBar>
          <Button className="w-full" onClick={onClick}>
            <Plus size={16} />
            {label}
          </Button>
        </MobileActionBar>
      )}
    </>
  );
}
