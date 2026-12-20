import { profile } from "../data/profile";
import { Reveal } from "./ui";

const GROUP_ICONS: Record<string, string> = {
  Languages: "</>",
  "Frameworks & Practices": "{ }",
  "Streaming & Real-time": "≋",
  "Databases & Search": "db",
  "Cloud & Infrastructure": "λ",
  "CI/CD & Observability": "↻",
};

/** Skills grouped by category: one card per group, compact icon chips inside. */
export default function Toolbox() {
  return (
    <div className="tool-groups">
      {Object.entries(profile.skills).map(([group, items], i) => (
        <Reveal key={group} delay={i * 0.06} className="tool-group">
          <h3>
            <span className="ico">{GROUP_ICONS[group] ?? "•"}</span>
            {group}
          </h3>
          <div className="tool-chips">
            {items.map((s) => (
              <span className="tool-chip" key={s.name}>
                {s.icon ? <img src={`/icons/${s.icon}`} alt="" loading="lazy" /> : <span className="tool-dot" aria-hidden="true" />}
                {s.name}
              </span>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
