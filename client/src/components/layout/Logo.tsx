// Sidebar branding uses the selected logo; the sign-in layout retains its compact wordmark.
export default function Logo({ sidebar = false }: { sidebar?: boolean }) {
  if (sidebar) return (
    <span className="inline-flex items-center gap-3">
      <img src="/favicon.png" alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-lg border border-line bg-white object-contain" />
      <span className="text-xl font-bold tracking-tight text-accent">FORGE</span>
    </span>
  );
  return (
    <span className="inline-flex items-baseline gap-1">
      <span className="text-xl font-bold tracking-tight text-accent">FORGE</span>
      <span className="text-xs font-medium text-muted">Careers</span>
    </span>
  );
}
