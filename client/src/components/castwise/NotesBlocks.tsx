import CodeBlock from "../test/CodeBlock";
import GraphDiagram from "./GraphDiagram";
import InlineText from "./InlineText";
import LifelinesDiagram from "./LifelinesDiagram";
import type { CastwiseBlock } from "../../lib/types";

// One block of a CastWise notes page: a paragraph, words to say aloud, a list, numbered steps, a text diagram or a table.
export default function NotesBlock({ block }: { block: CastwiseBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p className="text-sm leading-relaxed text-muted">
          <InlineText text={block.text} />
        </p>
      );

    case "h4":
      return <h4 className="pt-2 text-sm font-semibold">{block.text}</h4>;

    case "note":
      return (
        <aside className="rounded-xl border border-line border-l-4 border-l-warn bg-panel px-4 py-3 text-sm leading-relaxed">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">{block.label}</span>
          <span className="text-muted">
            <InlineText text={block.text} />
          </span>
        </aside>
      );

    case "say":
      return (
        <blockquote className="rounded-xl border border-line border-l-4 border-l-accent bg-panel px-4 py-3 text-sm leading-relaxed">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">Say it like this</span>
          <InlineText text={block.text} />
        </blockquote>
      );

    case "list":
      return (
        <ul className="flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-muted">
          {block.items.map((item, index) => (
            <li key={index}>
              <InlineText text={item} />
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <div className="flex flex-col gap-2">
          {block.title && <h4 className="text-sm font-semibold">{block.title}</h4>}
          <ol className="flex list-decimal flex-col gap-2 pl-5 text-sm leading-relaxed text-muted">
            {block.items.map((item, index) => (
              <li key={index}>
                <InlineText text={item} />
              </li>
            ))}
          </ol>
        </div>
      );

    case "diagram":
      return <CodeBlock code={block.text} label={block.label} lineNumbers={false} />;

    case "code":
      return <CodeBlock code={block.text} label={block.label} />;

    case "reveal":
      return (
        <details className="group rounded-xl border border-line bg-panel">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-accent">
            <span>{block.summary}</span>
            <span aria-hidden="true" className="text-xs font-medium text-accent group-open:hidden">
              Show the answer
            </span>
            <span aria-hidden="true" className="hidden text-xs font-medium text-muted group-open:inline">
              Hide
            </span>
          </summary>
          <div className="flex flex-col gap-4 border-t border-line px-4 py-4">
            {block.blocks.map((inner, index) => (
              <NotesBlock key={index} block={inner} />
            ))}
          </div>
        </details>
      );

    case "graph":
      return <GraphDiagram label={block.label} width={block.width} height={block.height} nodes={block.nodes} edges={block.edges} />;

    case "lifelines":
      return <LifelinesDiagram label={block.label} actors={block.actors} steps={block.steps} />;

    case "relations":
      return (
        <figure className="flex flex-col gap-2">
          <figcaption className="text-xs text-muted">{block.label}</figcaption>
          <ul className="flex flex-col gap-1 rounded-xl border border-line bg-panel px-4 py-2">
            {block.rows.map((row, index) => (
              <li key={index} className="flex flex-col gap-1 border-b border-line py-2.5 last:border-b-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm">
                  <span className="rounded-md border border-line bg-canvas px-2 py-0.5 font-semibold">{row.from}</span>
                  <span className="flex items-center gap-1.5 text-muted">
                    <code className="rounded bg-canvas px-1.5 py-0.5 text-xs text-accent">{row.field}</code>
                    <span aria-label="holds the id of">→</span>
                  </span>
                  <span className="rounded-md border border-line bg-canvas px-2 py-0.5 font-semibold">{row.to}</span>
                </div>
                {row.note && <p className="text-xs leading-relaxed text-muted">{row.note}</p>}
              </li>
            ))}
          </ul>
        </figure>
      );

    case "sequence": {
      // the parts of the conversation get a colour each, in the order they first speak
      const names = [...new Set(block.steps.flatMap((step) => [step.from, step.to]))];
      const tones = ["text-accent", "text-ok", "text-warn"];
      const actor = (name: string) => (
        <span className={`rounded-md border border-current px-2 py-0.5 ${tones[names.indexOf(name) % tones.length]}`}>{name}</span>
      );
      return (
        <figure className="flex flex-col gap-2">
          <figcaption className="text-xs text-muted">{block.label}</figcaption>
          <ol className="flex flex-col rounded-xl border border-line bg-panel">
            {block.steps.map((step, index) => (
              <li key={index} className="flex gap-3 border-b border-line px-4 py-3 last:border-b-0">
                <span className="w-5 shrink-0 pt-0.5 text-xs font-bold text-muted">{index + 1}</span>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold uppercase tracking-wide">
                    {actor(step.from)}
                    {step.from !== step.to && (
                      <>
                        <span className="text-muted" aria-label="sends to">
                          →
                        </span>
                        {actor(step.to)}
                      </>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed">
                    <InlineText text={step.text} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </figure>
      );
    }

    case "table":
      return (
        <>
          {/* a wide screen: a real table */}
          <div className="hidden overflow-x-auto rounded-xl border border-line md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-panel">
                  {block.head.map((cell) => (
                    <th key={cell} className="px-3 py-2 text-xs font-semibold text-muted">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b border-line last:border-b-0">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className={`px-3 py-2 align-top ${cellIndex === 0 ? "font-medium" : "text-muted"}`}>
                        <InlineText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* a phone: each row is a small card, the first cell is its title and every other cell has its column name above it */}
          <ul className="flex flex-col gap-3 md:hidden">
            {block.rows.map((row, rowIndex) => (
              <li key={rowIndex} className="overflow-hidden rounded-xl border border-line bg-panel">
                {/* the title of the card sits on its own band, so it is never mistaken for a value */}
                <div className="border-b border-line bg-canvas px-4 py-2.5 text-base font-semibold">
                  <InlineText text={row[0]} />
                </div>
                <dl className="flex flex-col">
                  {row.slice(1).map((cell, cellIndex) => (
                    <div key={cellIndex} className="flex flex-col gap-1 border-b border-line px-4 py-3 last:border-b-0">
                      <dt className="text-[11px] font-bold uppercase tracking-widest text-accent">{block.head[cellIndex + 1]}</dt>
                      <dd className="text-sm leading-relaxed text-fg">
                        <InlineText text={cell} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </>
      );
  }
}
