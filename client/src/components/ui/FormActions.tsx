import type { ReactNode } from "react";

import Button from "./Button";

// The two buttons at the bottom of a form in a modal: Cancel and the submit button (its label is the children).
// `fillOnPhone`: on a phone each button takes half of the row.
export default function FormActions({
  onCancel,
  loading,
  disabled,
  fillOnPhone = false,
  children,
}: {
  onCancel: () => void;
  loading: boolean;
  disabled?: boolean;
  fillOnPhone?: boolean;
  children: ReactNode;
}) {
  const fill = fillOnPhone ? "max-md:flex-1" : "";
  return (
    <div className="flex justify-end gap-2">
      <Button variant="secondary" className={fill} onClick={onCancel}>
        Cancel
      </Button>
      <Button type="submit" className={fill} loading={loading} disabled={disabled}>
        {children}
      </Button>
    </div>
  );
}
