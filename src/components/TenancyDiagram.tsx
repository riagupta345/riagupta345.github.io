import { prefersReducedMotion } from "../hooks/hooks";

const ROWS = [50, 130, 210];
const GW = { x: 270, y: 95, w: 100, h: 70 };

/* One route per client: client → gateway → that client's own instance. */
const route = (y: number) =>
  `M120,${y} C190,${y} 200,130 ${GW.x},130 L${GW.x + GW.w},130 C440,130 450,${y} 520,${y}`;

/** Simplified picture of the multi-tenant isolation in a shared query service. */
export default function TenancyDiagram() {
  const still = prefersReducedMotion();
  return (
    <figure className="tenancy">
      <svg viewBox="0 0 640 262" role="img" aria-label="Diagram: clients A, B and C go through one gateway, which routes each to its own instance">
        {ROWS.map((y, i) => (
          <path key={i} id={`route-${i}`} d={route(y)} className="tn-wire" />
        ))}
        {!still &&
          ROWS.flatMap((_, i) =>
            (i === 1 ? [0, 0.6, 1.2] : [i * 0.9]).map((delay) => (
              <circle key={`${i}-${delay}`} r={4.5} className="tn-packet">
                <animateMotion dur={i === 1 ? "1.8s" : "2.6s"} begin={`${delay}s`} repeatCount="indefinite">
                  <mpath href={`#route-${i}`} />
                </animateMotion>
              </circle>
            ))
          )}
        {ROWS.map((y, i) => (
          <g key={i} className={`tn-box ${i === 1 ? "busy" : ""}`}>
            <rect x={20} y={y - 18} width={100} height={36} rx={8} />
            <text x={70} y={y + 5}>client {"ABC"[i]}</text>
            <rect x={i === 1 ? 512 : 520} y={y - (i === 1 ? 26 : 18)} width={i === 1 ? 122 : 100} height={i === 1 ? 52 : 36} rx={8} />
            <text x={i === 1 ? 573 : 570} y={y + 5}>instance {"ABC"[i]}</text>
          </g>
        ))}
        <g className="tn-box">
          <rect x={GW.x} y={GW.y} width={GW.w} height={GW.h} rx={10} />
          <text x={GW.x + GW.w / 2} y={GW.y - 10}>gateway</text>
        </g>
        <text className="tn-label" x={70} y={254}>clients</text>
        <text className="tn-label" x={562} y={254}>per-client instances</text>
      </svg>
      <figcaption>
        A simplified, illustrative picture of the multi-tenant isolation I designed for a shared query service: a gateway routes
        each client to its own instance, so a busy client gets more capacity without crowding out the rest.
      </figcaption>
    </figure>
  );
}
