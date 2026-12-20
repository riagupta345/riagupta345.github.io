import { useMemo, type CSSProperties } from "react";
import type { ArtKind } from "../data/types";

/** Tiny deterministic PRNG so the art is stable across renders. */
const rng = (seed: number) => () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const ACC = ["art-a1", "art-a2", "art-a3"];
const d = (s: number): CSSProperties => ({ animationDelay: `${s.toFixed(2)}s` });

function Prune() {
  const { edges, nodes } = useMemo(() => {
    const r = rng(7);
    const layers = [4, 6, 6, 3], xs = [40, 120, 200, 280];
    const pos = layers.map((n, li) => Array.from({ length: n }, (_, k) => [xs[li], 85 + (k - (n - 1) / 2) * 24]));
    const edges: { a: number[]; b: number[]; cut: boolean; delay: number }[] = [];
    for (let l = 0; l < pos.length - 1; l++)
      for (const a of pos[l]) for (const b of pos[l + 1]) edges.push({ a, b, cut: r() < 0.62, delay: r() * 1.2 });
    return { edges, nodes: pos.flat() };
  }, []);
  return (
    <svg viewBox="0 0 320 170">
      {edges.map((e, i) => (
        <line key={i} className={`prune-edge ${e.cut ? "cut" : ""}`} style={d(e.delay)} x1={e.a[0]} y1={e.a[1]} x2={e.b[0]} y2={e.b[1]} />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} className={`node-pulse ${ACC[i % 3]}`} style={d(i * 0.13)} cx={x} cy={y} r={6} />
      ))}
      <text className="art-text" x={300} y={160} fontSize={10} textAnchor="end">params ÷ 52×</text>
    </svg>
  );
}

function Search() {
  const widths = [210, 170, 230, 150, 190];
  return (
    <svg viewBox="0 0 320 170">
      <rect x={30} y={14} width={260} height={18} rx={9} fill="none" className="art-line" strokeWidth={1.2} />
      <text className="art-text" x={44} y={27} fontSize={9}>query += relevant_terms ▍</text>
      {widths.map((w, i) => (
        <g key={i}>
          <rect x={40} y={42 + i * 20} width={w} height={7} rx={3.5} className="art-muted" />
          <rect x={60 + i * 25} y={42 + i * 20} width={36 + (i % 2) * 18} height={7} rx={3.5} className={ACC[i % 3]} />
        </g>
      ))}
      <g className="scan">
        <circle cx={70} cy={92} r={26} fill="none" className="s-a2" strokeWidth={3} />
        <line x1={89} y1={111} x2={104} y2={126} className="s-a2" strokeWidth={5} strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Photo() {
  const cards: [number, number, number, string][] = [[46, 40, -8, "a1"], [110, 30, 4, "a3"], [176, 44, -3, "a2"]];
  return (
    <svg viewBox="0 0 320 170">
      {cards.map(([x, y, r, c], i) => (
        <g key={i} className="float" style={d(i * 0.6)}>
          <g transform={`rotate(${r} ${x + 30} ${y + 36})`}>
            <rect x={x} y={y} width={60} height={72} rx={4} className="art-card" />
            <rect x={x + 6} y={y + 6} width={48} height={44} rx={2} className={`art-${c}`} opacity={0.85} />
            <circle cx={x + 20} cy={y + 20} r={5} fill="#fff" opacity={0.7} />
            <path d={`M${x + 6} ${y + 50} l14 -16 10 10 8 -6 16 12z`} fill="#000" opacity={0.25} />
          </g>
        </g>
      ))}
      <g className="wave">
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={252 + i * 6} y={70} width={3} height={16 + (i % 3) * 10} rx={1.5} className="art-a2" style={d(i * 0.09)} />
        ))}
      </g>
      <text className="art-text" x={270} y={125} fontSize={9} textAnchor="middle">"show me dogs"</text>
    </svg>
  );
}

function Chat() {
  const bubbles: [number, number, number, string, string, boolean][] = [
    [30, 22, 150, "", "Sushi in Midtown, 4 ppl?", false],
    [130, 58, 160, "art-a1", "On it, checking Yelp…", true],
    [30, 94, 175, "", "SQS → Lambda → DynamoDB", false],
    [150, 130, 140, "art-a3", "Sent 3 picks to SMS!", true],
  ];
  return (
    <svg viewBox="0 0 320 170">
      {bubbles.map(([x, y, w, cls, txt, right], i) => (
        <g key={i} className="bubble" style={d(i * 0.6)}>
          <rect x={x} y={y} width={w} height={26} rx={13} className={right ? cls : "art-card"} />
          <text x={x + 13} y={y + 17} fontSize={10} className={right ? "art-ink-dark" : "art-text"}>{txt}</text>
        </g>
      ))}
    </svg>
  );
}

function Gan() {
  const { noise, cells } = useMemo(() => {
    const r = rng(3);
    const cells = Array.from({ length: 64 }, (_, i) => ({ r: Math.floor(i / 8), c: i % 8, o: 0.08 + r() * 0.3 }));
    const noise = Array.from({ length: 64 }, () => r() * 0.5);
    return { noise, cells };
  }, []);
  return (
    <svg viewBox="0 0 320 170">
      {noise.map((o, i) => (
        <rect key={i} x={30 + (i % 8) * 11} y={41 + Math.floor(i / 8) * 11} width={10} height={10} rx={2} className="art-muted-fill" opacity={o} />
      ))}
      <text className="art-text" x={76} y={148} fontSize={9} textAnchor="middle">z + "a red bird"</text>
      <defs>
        <marker id="gan-arr" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
          <path d="M0 0L10 5L0 10z" className="art-a2" />
        </marker>
      </defs>
      <path d="M134 85 h44" className="s-a2" strokeWidth={2} markerEnd="url(#gan-arr)" />
      <text className="art-text" x={156} y={76} fontSize={9} textAnchor="middle">G(z|t)</text>
      {cells.map(({ r, c, o }) => (
        <rect
          key={`${r}-${c}`}
          className={`pix ${ACC[(r + c) % 3]}`}
          style={{ ["--o1" as string]: o.toFixed(2), ...d((r + c) * 0.06) }}
          x={196 + c * 11}
          y={41 + r * 11}
          width={10}
          height={10}
          rx={2}
        />
      ))}
      <text className="art-text" x={240} y={148} fontSize={9} textAnchor="middle">64×64 → 256×256</text>
    </svg>
  );
}

function Caption() {
  return (
    <svg viewBox="0 0 320 170">
      <rect x={30} y={22} width={120} height={96} rx={8} className="art-card" />
      <circle cx={62} cy={52} r={12} className="art-a1" />
      <path d="M30 118 l40 -40 26 26 18 -14 36 28z" className="art-a3" opacity={0.8} />
      <g className="float">
        <rect x={168} y={44} width={40} height={40} rx={8} fill="none" className="s-a2" strokeWidth={2} />
        <text x={188} y={69} fontSize={10} textAnchor="middle" className="art-text">CNN</text>
      </g>
      <g className="float" style={d(0.8)}>
        <rect x={226} y={44} width={60} height={40} rx={8} fill="none" className="s-a1" strokeWidth={2} />
        <text x={256} y={69} fontSize={10} textAnchor="middle" className="art-text">RNN</text>
      </g>
      <path d="M150 64 h16 M208 64 h16" className="art-line" strokeWidth={1.5} />
      <g className="typed">
        <text x={30} y={146} fontSize={11} className="art-ink">"a dog runs across the grass"</text>
      </g>
    </svg>
  );
}

/** Tissue slide with a sliding window painting a tumor heatmap. */
function Pathology() {
  const tiles = useMemo(() => {
    const out: { x: number; y: number; p: number }[] = [];
    const cx = 150, cy = 86;
    for (let r = 0; r < 9; r++)
      for (let c = 0; c < 16; c++) {
        const x = 70 + c * 11, y = 38 + r * 11;
        const inTissue = ((x - 158) / 92) ** 2 + ((y - 86) / 52) ** 2 < 1;
        if (!inTissue) continue;
        const dist = Math.hypot(x - cx - 28, y - cy + 6);
        out.push({ x, y, p: Math.max(0, 1 - dist / 40) });
      }
    return out;
  }, []);
  return (
    <svg viewBox="0 0 320 170">
      <ellipse cx={164} cy={91} rx={100} ry={60} className="tissue" />
      <ellipse cx={150} cy={96} rx={70} ry={38} className="tissue tissue2" />
      {tiles.map((t, i) => (
        <rect
          key={i}
          x={t.x}
          y={t.y}
          width={10}
          height={10}
          rx={1.5}
          className={t.p > 0.55 ? "art-a2 heat" : t.p > 0.15 ? "art-a1 heat" : "art-a3 heat cool"}
          style={{ ["--hp" as string]: (0.15 + t.p * 0.85).toFixed(2), ...d((t.x - 70) / 140) }}
        />
      ))}
      <rect x={70} y={38} width={22} height={22} rx={3} className="window" fill="none" strokeWidth={2} />
      <text className="art-text" x={300} y={160} fontSize={10} textAnchor="end">AUC 0.99+</text>
      <text className="art-text" x={20} y={160} fontSize={10}>CAMELYON16</text>
    </svg>
  );
}

const MAP: Record<ArtKind, () => JSX.Element> = {
  prune: Prune,
  search: Search,
  photo: Photo,
  chat: Chat,
  gan: Gan,
  caption: Caption,
  pathology: Pathology,
};

export default function ProjectArt({ kind }: { kind: ArtKind }) {
  const C = MAP[kind];
  return <C />;
}
