import { useId } from "react";

interface GraphNode {
  id: string;
  label: string;
  sub?: string; // a second, smaller line (the fields that matter)
  x: number; // the centre of the box
  y: number;
  w?: number;
}

interface GraphEdge {
  from: string;
  to: string;
  label?: string;
  lx?: number; // where the label is centred (when left out, it is placed beside the middle of the line)
  ly?: number;
  elbow?: boolean; // go down or up first, then across, then to the box (several boxes can then share one line into the same box)
}

const NODE_H = 32;
const NODE_H_WITH_SUB = 46;

// A drawn picture of boxes joined by arrows (an arrow points to the box whose id is held). The picture is an SVG that scales with
// the width of the page, so the text keeps its proportions on a phone.
export default function GraphDiagram({ label, width, height, nodes, edges }: { label: string; width: number; height: number; nodes: GraphNode[]; edges: GraphEdge[] }) {
  const markerId = useId();
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const heightOf = (node: GraphNode) => (node.sub ? NODE_H_WITH_SUB : NODE_H);
  const widthOf = (node: GraphNode) => node.w ?? 100;

  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="text-xs text-muted">{label}</figcaption>
      <div className="flex justify-center rounded-xl border border-line bg-panel p-3">
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="h-auto w-full max-w-[520px]">
          <defs>
            <marker id={markerId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" className="fill-accent" />
            </marker>
          </defs>

          {edges.map((edge, index) => {
            const from = byId.get(edge.from);
            const to = byId.get(edge.to);
            if (!from || !to) return null;

            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const vertical = Math.abs(dy) >= Math.abs(dx) || edge.elbow;

            // where the line leaves the first box and enters the second
            let sx = from.x;
            let sy = from.y;
            let ex = to.x;
            let ey = to.y;
            if (vertical) {
              sy = from.y + (dy < 0 ? -heightOf(from) / 2 : heightOf(from) / 2);
              ey = to.y + (dy < 0 ? heightOf(to) / 2 : -heightOf(to) / 2);
            } else {
              sx = from.x + (dx < 0 ? -widthOf(from) / 2 : widthOf(from) / 2);
              ex = to.x + (dx < 0 ? widthOf(to) / 2 : -widthOf(to) / 2);
            }

            const midY = (sy + ey) / 2;
            const path = edge.elbow ? `M ${sx} ${sy} V ${midY} H ${ex} V ${ey}` : `M ${sx} ${sy} L ${ex} ${ey}`;

            // the label: given, or beside the middle of the line (right of a vertical line, above a horizontal one)
            const lx = edge.lx ?? (vertical ? sx + 8 : (sx + ex) / 2);
            const ly = edge.ly ?? (vertical ? midY + 4 : sy - 7);
            const anchor = edge.lx !== undefined || !vertical ? "middle" : "start";

            return (
              <g key={index}>
                <path d={path} fill="none" strokeWidth="1.6" className="stroke-accent" markerEnd={`url(#${markerId})`} />
                {edge.label && (
                  <text x={lx} y={ly} textAnchor={anchor} fontSize="11" fontWeight="600" strokeWidth="4" paintOrder="stroke" className="fill-fg stroke-panel">
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {nodes.map((node) => {
            const w = widthOf(node);
            const h = heightOf(node);
            return (
              <g key={node.id}>
                <rect x={node.x - w / 2} y={node.y - h / 2} width={w} height={h} rx="8" strokeWidth="1.2" className="fill-canvas stroke-line" />
                <text x={node.x} y={node.sub ? node.y - 3 : node.y + 4} textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-fg">
                  {node.label}
                </text>
                {node.sub && (
                  <text x={node.x} y={node.y + 12} textAnchor="middle" fontSize="9.5" className="fill-muted">
                    {node.sub}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </figure>
  );
}
