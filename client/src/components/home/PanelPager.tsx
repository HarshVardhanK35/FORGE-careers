import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "../ui/Button";

export default function PanelPager({ page, pages, onChange, label }: {
  page: number; pages: number; onChange: (page: number) => void; label: string;
}) {
  return (
    <nav aria-label={`${label} pages`} className="mt-auto flex shrink-0 items-center justify-end gap-2 text-xs text-muted">
      <Button size="sm" variant="ghost" aria-label={`Previous ${label.toLowerCase()} page`} disabled={page === 0} onClick={() => onChange(page - 1)}><ChevronLeft size={14} /></Button>
      <span aria-live="polite">Page {page + 1} of {pages}</span>
      <Button size="sm" variant="ghost" aria-label={`Next ${label.toLowerCase()} page`} disabled={page + 1 >= pages} onClick={() => onChange(page + 1)}><ChevronRight size={14} /></Button>
    </nav>
  );
}
