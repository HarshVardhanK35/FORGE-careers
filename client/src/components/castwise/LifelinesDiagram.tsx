import { useId } from "react";

interface LifelineStep {
  from: string;
  to: string; // the same as `from`: the part does something by itself (drawn as a box on its line)
  text: string;
  reply?: boolean; // an answer going back (a dashed arrow)
}

const WIDTH = 360;
const HEAD_H = 28;
const ROW_H = 40;
const CHAR_W = 6.1; // the width of one character at the text size used, to size the boxes

// A sequence picture: one vertical line for each part (the browser, the server, the database), the steps from top to bottom, an arrow
// when one part talks to another and a box when a part works alone. It is an SVG, so it scales with the width of the page.
export default function LifelinesDiagram({ label, actors, steps }: { label: string; actors: string[]; steps: LifelineStep[] }) {
  const markerId = useId();
  const xOf = (name: string) => (WIDTH * (actors.indexOf(name) + 0.5)) / actors.length;
  const height = HEAD_H + 14 + steps.length * ROW_H + 8;

  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="text-xs text-muted">{label}</figcaption>
      <div className="flex justify-center rounded-xl border border-line bg-panel p-3">
        <svg viewBox={`0 0 ${WIDTH} ${height}`} role="img" aria-label={label} className="h-auto w-full max-w-[520px]">
          <defs>
            <marker id={markerId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" className="fill-accent" />
            </marker>
          </defs>

          {/* the parts: a name box at the top and a dashed line down */}
          {actors.map((name) => (
            <g key={name}>
              <line x1={xOf(name)} y1={HEAD_H} x2={xOf(name)} y2={height - 4} strokeWidth="1.2" strokeDasharray="4 4" className="stroke-line" />
              <rect x={xOf(name) - 42} y={2} width={84} height={HEAD_H - 6} rx="7" strokeWidth="1.2" className="fill-canvas stroke-accent" />
              <text x={xOf(name)} y={HEAD_H / 2 + 3} textAnchor="middle" fontSize="12" fontWeight="700" className="fill-fg">
                {name}
              </text>
            </g>
          ))}

          {steps.map((step, index) => {
            const y = HEAD_H + 14 + index * ROW_H + ROW_H / 2;
            const number = (
              <text x={6} y={y + 4} fontSize="10" fontWeight="700" className="fill-muted">
                {index + 1}
              </text>
            );

            // a part working alone: a box on its own line
            if (step.from === step.to) {
              const w = Math.min(step.text.length * CHAR_W + 18, WIDTH - 40);
              const cx = Math.min(Math.max(xOf(step.from), w / 2 + 22), WIDTH - w / 2 - 4);
              return (
                <g key={index}>
                  {number}
                  <rect x={cx - w / 2} y={y - 13} width={w} height={26} rx="6" strokeWidth="1.2" className="fill-canvas stroke-line" />
                  <text x={cx} y={y + 4} textAnchor="middle" fontSize="10.5" className="fill-fg">
                    {step.text}
                  </text>
                </g>
              );
            }

            // an arrow from one part to another, with its words above it
            const direction = xOf(step.to) > xOf(step.from) ? 1 : -1;
            const x1 = xOf(step.from) + direction * 4;
            const x2 = xOf(step.to) - direction * 4;
            return (
              <g key={index}>
                {number}
                <line x1={x1} y1={y + 6} x2={x2} y2={y + 6} strokeWidth="1.6" strokeDasharray={step.reply ? "5 3" : undefined} markerEnd={`url(#${markerId})`} className="stroke-accent" />
                <text x={(x1 + x2) / 2} y={y - 4} textAnchor="middle" fontSize="10.5" fontWeight="600" strokeWidth="4" paintOrder="stroke" className="fill-fg stroke-panel">
                  {step.text}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </figure>
  );
}
