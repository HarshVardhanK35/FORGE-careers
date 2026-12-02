import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

// A dashed box with an icon and a message, for a list or a panel that has nothing to show yet. Children go under the message
// (a button, a second line). `className` adds to the box (for example to make it fill the space).
export default function EmptyState({
  icon: Icon,
  message,
  className = "",
  children,
}: {
  icon: LucideIcon;
  message?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`flex flex-col items-center gap-3 rounded-xl border border-dashed border-line px-6 py-12 text-center ${className}`}>
      <Icon size={28} className="text-muted" aria-hidden="true" />
      {message && <p className="text-sm text-muted">{message}</p>}
      {children}
    </div>
  );
}
