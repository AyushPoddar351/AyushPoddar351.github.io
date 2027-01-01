import { useId } from 'react';
import type { DiagramEdge, DiagramNode } from '../types/journey';

interface ArchitectureDiagramProps {
  title?: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

const NODE_W = 136;
const NODE_H = 54;

const TONE_STYLES: Record<
  NonNullable<DiagramNode['tone']>,
  { fill: string; stroke: string; label: string; sub: string }
> = {
  cyan: {
    fill: 'rgba(34, 211, 238, 0.12)',
    stroke: 'rgba(34, 211, 238, 0.6)',
    label: '#ecfeff',
    sub: '#67e8f9',
  },
  teal: {
    fill: 'rgba(20, 184, 166, 0.12)',
    stroke: 'rgba(20, 184, 166, 0.58)',
    label: '#f0fdfa',
    sub: '#5eead4',
  },
  blue: {
    fill: 'rgba(56, 189, 248, 0.11)',
    stroke: 'rgba(56, 189, 248, 0.55)',
    label: '#f0f9ff',
    sub: '#7dd3fc',
  },
  amber: {
    fill: 'rgba(251, 191, 36, 0.11)',
    stroke: 'rgba(251, 191, 36, 0.58)',
    label: '#fffbeb',
    sub: '#fcd34d',
  },
  neutral: {
    fill: 'rgba(15, 29, 54, 0.85)',
    stroke: 'rgba(148, 163, 184, 0.35)',
    label: '#e2e8f0',
    sub: '#94a3b8',
  },
};

export function ArchitectureDiagram({ title, width, height, nodes, edges }: ArchitectureDiagramProps) {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const rawId = useId();
  const markerId = `arrow-${rawId.replace(/:/g, '')}`;

  return (
    <div
      style={{
        borderRadius: 12,
        border: '1px solid rgba(56, 189, 248, 0.16)',
        background: 'rgba(4, 10, 22, 0.72)',
        padding: '12px 14px',
        overflowX: 'auto',
      }}
    >
      {title && (
        <div
          className="mono-label"
          style={{ marginBottom: 8, color: '#94a3b8', fontSize: '0.65rem' }}
        >
          {title}
        </div>
      )}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={title ? `${title} architecture diagram` : 'System architecture diagram'}
        style={{ width: '100%', minWidth: 460, height: 'auto', display: 'block' }}
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(34, 211, 238, 0.72)" />
          </marker>
        </defs>

        {edges.map((edge, idx) => {
          const from = nodeMap.get(edge.from);
          const to = nodeMap.get(edge.to);
          if (!from || !to) return null;

          const startX = from.x + NODE_W / 2;
          const startY = from.y + NODE_H / 2;
          const endX = to.x + NODE_W / 2;
          const endY = to.y + NODE_H / 2;

          // Attach neatly to box borders
          let x1 = startX;
          let y1 = startY;
          let x2 = endX;
          let y2 = endY;

          if (Math.abs(endX - startX) >= Math.abs(endY - startY)) {
            x1 = endX > startX ? from.x + NODE_W : from.x;
            x2 = endX > startX ? to.x - 2 : to.x + NODE_W + 2;
          } else {
            y1 = endY > startY ? from.y + NODE_H : from.y;
            y2 = endY > startY ? to.y - 2 : to.y + NODE_H + 2;
          }

          const midX = (x1 + x2) / 2;
          const midY = (y1 + y2) / 2;

          return (
            <g key={`${edge.from}-${edge.to}-${idx}`}>
              <path
                d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                fill="none"
                stroke={edge.dashed ? 'rgba(148, 163, 184, 0.5)' : 'rgba(34, 211, 238, 0.55)'}
                strokeWidth="1.5"
                strokeDasharray={edge.dashed ? '4 4' : undefined}
                markerEnd={`url(#${markerId})`}
              />
              {edge.label && (
                <text
                  x={midX}
                  y={midY - 6}
                  textAnchor="middle"
                  fill="#94a3b8"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {edge.label}
                </text>
              )}
            </g>
          );
        })}

        {nodes.map((node) => {
          const style = TONE_STYLES[node.tone ?? 'neutral'];
          return (
            <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
              <rect
                width={NODE_W}
                height={NODE_H}
                rx="9"
                fill={style.fill}
                stroke={style.stroke}
                strokeWidth="1.2"
              />
              <text
                x={NODE_W / 2}
                y={node.sublabel ? 22 : 31}
                textAnchor="middle"
                fill={style.label}
                fontSize="11.2"
                fontWeight="600"
                fontFamily="Space Grotesk, system-ui, sans-serif"
              >
                {node.label}
              </text>
              {node.sublabel && (
                <text
                  x={NODE_W / 2}
                  y={39}
                  textAnchor="middle"
                  fill={style.sub}
                  fontSize="8.8"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.sublabel}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
