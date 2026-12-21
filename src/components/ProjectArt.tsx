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
    // Whole filters (hidden-layer nodes) get pruned, taking all their edges with them; plus some extra edges.
    const prunedNode = (li: number, k: number) => li > 0 && li < layers.length - 1 && (k + li) % 3 === 0;
    for (let l = 0; l < pos.length - 1; l++)
      pos[l].forEach((a, ka) =>
        pos[l + 1].forEach((b, kb) =>
          edges.push({ a, b, cut: prunedNode(l, ka) || prunedNode(l + 1, kb) || r() < 0.4, delay: r() * 0.25 }),
        ),
      );
    const nodes = pos.flatMap((col, li) => col.map(([x, y], k) => ({ x, y, cut: prunedNode(li, k) })));
    return { edges, nodes };
  }, []);
  return (
    <svg viewBox="0 0 320 170">
      {edges.map((e, i) => (
        <line key={i} className={`prune-edge ${e.cut ? "cut" : ""}`} style={d(e.delay)} x1={e.a[0]} y1={e.a[1]} x2={e.b[0]} y2={e.b[1]} />
      ))}
      {nodes.map(({ x, y, cut }, i) => (
        <circle key={i} className={`${cut ? "node-cut" : "node-pulse"} ${ACC[i % 3]}`} style={cut ? undefined : d(i * 0.13)} cx={x} cy={y} r={6} />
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
  const bubbles: [number, string, string, boolean][] = [
    [22, "", "Sushi in Midtown, 4 ppl?", false],
    [58, "art-a1", "On it, checking Yelp…", true],
    [94, "", "SQS → Lambda → DynamoDB", false],
    [130, "art-a3", "Sent 3 picks to SMS!", true],
  ];
  // Width from the text: the mono font is ~6px per character at 10px, plus 13px padding each side.
  const width = (t: string) => Math.ceil(t.length * 6) + 28;
  return (
    <svg viewBox="0 0 320 170">
      {bubbles.map(([y, cls, txt, right], i) => {
        const w = width(txt), x = right ? 300 - w : 20;
        return (
          <g key={i} className="bubble" style={d(i * 0.6)}>
            <rect x={x} y={y} width={w} height={26} rx={13} className={right ? cls : "art-card"} />
            <text x={x + 13} y={y + 17} fontSize={10} className={right ? "art-ink-dark" : "art-text"}>{txt}</text>
          </g>
        );
      })}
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

/**
 * MediSphere: packets stream from the cloud into the phone; a heart monitor sits on screen; history entries
 * appear and the latest is flagged; on a map, a radar ping from "you" finds the nearest doctor.
 */
function Medical() {
  const entries: [number, number, string][] = [[88, 62, "art-a1"], [112, 48, "art-a3"], [136, 56, "art-a2"]];
  // One heartbeat, repeated so the strip can scroll seamlessly (period 40px).
  const beat = (x: number) => `M${x} 58 h10 l3 -5 3 5 h4 l3 -16 4 26 3 -10 h10`;
  const strip = Array.from({ length: 6 }, (_, i) => beat(108 + i * 40)).join(" ");
  // Map of nearby clinics: a dot grid; "you" at (262,88); nearest doctor lights up when the ping reaches it.
  const { dots } = useMemo(() => {
    const r = rng(11);
    const dots: { x: number; y: number; doc: boolean }[] = [];
    for (let row = 0; row < 7; row++)
      for (let col = 0; col < 6; col++) {
        const x = 232 + col * 13 + (row % 2) * 6, y = 44 + row * 13;
        // Other clinics stay farther away than the match (~32px), so the highlighted one really is the nearest.
        dots.push({ x, y, doc: r() < 0.22 && Math.hypot(x - 262, y - 88) > 42 });
      }
    return { dots };
  }, []);
  return (
    <svg viewBox="0 0 320 170">
      {/* cloud + data packets streaming into the phone */}
      <path d="M16 72 a12 12 0 0 1 5 -23 a17 17 0 0 1 31 -5 a12 12 0 0 1 17 11 a10 10 0 0 1 -2 17z" className="art-card" strokeWidth={1.4} />
      <path d="M68 66 H110" className="sync" />
      {[0, 0.5, 1].map((t, i) => (
        <circle key={i} cx={70} cy={66} r={3} className={`packet ${ACC[i]}`} style={d(t)} />
      ))}

      {/* phone: header, live heart-monitor strip, health timeline, flagged entry */}
      <rect x={110} y={14} width={104} height={170} rx={16} className="art-card" strokeWidth={1.5} />
      <path d="M120 27 h4 v-4 h4 v4 h4 v4 h-4 v4 h-4 v-4 h-4z" className="art-a2" />
      <rect x={140} y={25} width={40} height={6} rx={3} className="art-muted" />
      <rect x={118} y={40} width={88} height={30} rx={6} className="monitor-bg" />
      <clipPath id="ecg-clip"><rect x={118} y={40} width={88} height={30} rx={6} /></clipPath>
      <g clipPath="url(#ecg-clip)">
        <path d={strip} fill="none" className="s-a1" strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round" />
      </g>
      <path d="M126 84 v52" className="art-line" strokeWidth={1.2} opacity={0.3} />
      {entries.map(([y, w, c], i) => (
        <g key={y} className="entry" style={d(i * 0.45)}>
          <circle cx={126} cy={y} r={4.5} className={c} />
          <rect x={137} y={y - 3.5} width={w} height={7} rx={3.5} className={i === 2 ? "art-a2" : "art-muted"} />
        </g>
      ))}
      <g className="alert">
        <path d="M198 129 l8 14 h-16z" className="art-a2" />
        <path d="M198 134 v4 M198 140.5 v0.5" stroke="#fff" strokeWidth={1.6} strokeLinecap="round" />
      </g>

      {/* nearby-doctor map: radar ping from "you" finds the closest clinic */}
      {dots.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.doc ? 3 : 1.8} className={p.doc ? "art-a1 map-doc" : "art-muted-fill map-dot"} />
      ))}
      <circle cx={262} cy={88} r={30} className="radar" fill="none" />
      <circle cx={262} cy={88} r={4} className="art-a3" />
      <circle cx={288} cy={70} r={3.5} className="art-a1 match-dot" />
      <path d="M262 88 L288 70" className="route" />
    </svg>
  );
}

/** Emails flow through a model and get sorted into inbox / spam. */
function Spam() {
  const mails: [number, boolean][] = [[0, false], [1.3, true], [2.6, false], [3.9, true]];
  return (
    <svg viewBox="0 0 320 170">
      <rect x={128} y={56} width={64} height={48} rx={10} fill="none" className="s-a3" strokeWidth={2} />
      <text className="art-text" x={160} y={84} fontSize={10} textAnchor="middle">model</text>
      <text className="art-text" x={160} y={124} fontSize={8} textAnchor="middle">↻ retrain</text>
      <rect x={250} y={22} width={56} height={30} rx={6} className="art-card" />
      <text className="art-text" x={278} y={41} fontSize={9} textAnchor="middle">inbox</text>
      <rect x={250} y={112} width={56} height={30} rx={6} className="art-card" />
      <text className="art-text" x={278} y={131} fontSize={9} textAnchor="middle">spam</text>
      {mails.map(([delay, spam], i) => (
        <g key={i} className={`mail ${spam ? "to-spam" : "to-inbox"}`} style={d(delay)}>
          <rect x={14} y={70} width={30} height={20} rx={3} className={spam ? "art-a2" : "art-a1"} />
          <path d="M14 70 l15 11 15 -11" fill="none" stroke="#fff" strokeWidth={1.4} />
        </g>
      ))}
    </svg>
  );
}

const MAP: Record<ArtKind, () => JSX.Element> = {
  medical: Medical,
  spam: Spam,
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
