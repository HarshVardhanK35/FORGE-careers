// A closed box with a line to open it: the long text inside stays hidden until it is wanted. It is a plain HTML element (details), so
// it works with the keyboard and needs no state.
export default function TextToggle({ label, text }: { label: string; text: string }) {
  return (
    <details className="rounded-xl border border-line bg-panel">
      <summary className="cursor-pointer px-4 py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-accent">{label}</summary>
      <pre className="whitespace-pre-wrap break-words border-t border-line px-4 py-3 font-sans text-sm text-muted">{text}</pre>
    </details>
  );
}
