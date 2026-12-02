import { MousePointerClick } from "lucide-react";

import { usePageTitle } from "../../context/PageHeaderContext";
import EmptyState from "../ui/EmptyState";

// The right side of a split page while nothing is chosen. It also sets the header title,
// so the title goes back to the page name after an item is closed or deleted.
export default function NothingSelected({ title, message }: { title: string; message: string }) {
  usePageTitle(title);

  return (
    <EmptyState icon={MousePointerClick} message={message} className="flex-1 justify-center" />
  );
}
