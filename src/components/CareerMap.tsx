import { motion } from "framer-motion";
import { useMemo } from "react";
import { DOTS, MAP } from "../data/worldDots";

const xy = (lon: number, lat: number) => [
  ((lon - MAP.lon0) / (MAP.lon1 - MAP.lon0)) * MAP.w,
  ((MAP.lat1 - lat) / (MAP.lat1 - MAP.lat0)) * MAP.h,
];

const CITIES = {
  delhi: { name: "Delhi", at: xy(77.2, 28.6), dx: -10, dy: 4, anchor: "end" },
  blr: { name: "Bengaluru", at: xy(77.6, 13), dx: -10, dy: 4, anchor: "end" },
  nyc: { name: "New York", at: xy(-74, 40.7), dx: 12, dy: 4, anchor: "start" },
  sf: { name: "San Francisco", at: xy(-122.4, 37.8), dx: -8, dy: 26, anchor: "start" },
} as const;
export type City = keyof typeof CITIES;
export const cityName = (c: City) => CITIES[c].name;

/** Where each job was based, for highlighting from the experience list. */
export const JOB_CITY: Record<string, City> = {
  bloomberg: "nyc",
  columbia: "nyc",
  salesforce: "sf",
  samsung: "blr",
  "samsung-intern": "blr",
};

/* Each leg bends upward by `lift` (a share of its length; negative bends down). */
const LEGS: { from: City; to: City; lift: number }[] = [
  { from: "delhi", to: "blr", lift: 0.25 },
  { from: "blr", to: "nyc", lift: 0.22 },
  { from: "nyc", to: "sf", lift: 0.22 },
  { from: "sf", to: "nyc", lift: -0.12 },
];

const arc = (a: readonly number[], b: readonly number[], lift: number) => {
  const [x1, y1] = a, [x2, y2] = b;
  const len = Math.hypot(x2 - x1, y2 - y1);
  return `M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 - len * lift} ${x2},${y2}`;
};

const WORK_CITIES = new Set<City>(Object.values(JOB_CITY));

/** Dotted world map with the cities I've lived and worked in, drawn as a route. */
export default function CareerMap({
  active = "nyc",
  caption = true,
  onHover,
}: {
  active?: City;
  caption?: boolean;
  onHover?: (c: City | null) => void;
}) {
  const dots = useMemo(() => DOTS.split(";").map((p) => p.split(",").map(Number)), []);
  return (
    <figure className="career-map">
      <svg viewBox={`0 0 ${MAP.w} ${MAP.h}`} role="img" aria-label="Map: Delhi, Bengaluru, New York, San Francisco, then back to New York">
        <g className="map-land">
          {dots.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={2.1} />
          ))}
        </g>
        {LEGS.map((l, i) => (
          <motion.path
            key={i}
            className="map-leg"
            d={arc(CITIES[l.from].at, CITIES[l.to].at, l.lift)}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.5 }}
          />
        ))}
        {(Object.keys(CITIES) as City[]).map((k) => {
          const c = CITIES[k];
          const on = k === active;
          const hoverable = onHover && WORK_CITIES.has(k);
          return (
            <g
              key={k}
              className={`map-city ${on ? "home" : ""} ${hoverable ? "hoverable" : ""}`}
              onMouseEnter={hoverable ? () => onHover(k) : undefined}
              onMouseLeave={hoverable ? () => onHover(null) : undefined}
            >
              {hoverable && <circle className="map-hit" cx={c.at[0]} cy={c.at[1]} r={22} />}
              {on && <circle className="map-pulse" cx={c.at[0]} cy={c.at[1]} r={7} />}
              <circle cx={c.at[0]} cy={c.at[1]} r={on ? 6.5 : 4.5} />
              <text x={c.at[0] + c.dx} y={c.at[1] + c.dy} textAnchor={c.anchor}>
                {c.name}
              </text>
            </g>
          );
        })}
      </svg>
      {caption && <figcaption>Delhi → Bengaluru → New York, a summer in San Francisco, and back to New York.</figcaption>}
    </figure>
  );
}
