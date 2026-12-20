import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { experience } from "../data/experience";
import TenancyDiagram from "./TenancyDiagram";
import { Emph, Reveal } from "./ui";

/* Career bar spans (fractional years). Clicking one selects that job. */
/* The two Columbia TA terms (Jan–Apr and Sep–Dec 2022) sit either side of the Salesforce internship. */
const SPANS = [
  { id: "samsung-intern", from: 2018.37, to: 2018.55, lane: 0 },
  { id: "samsung", from: 2019.45, to: 2021.55, lane: 0 },
  { id: "columbia", from: 2022.0, to: 2022.33, lane: 0 },
  { id: "salesforce", from: 2022.36, to: 2022.64, lane: 0 },
  { id: "columbia", from: 2022.68, to: 2022.95, lane: 0 },
  { id: "bloomberg", from: 2023.1, to: 2026.97, lane: 0 },
];
const START = 2018, END = 2027;
const pct = (y: number) => ((y - START) / (END - START)) * 100;

export const Logo = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
  <span className={`logo-tile ${className}`}>
    <img src={`/logos/${src}`} alt={alt} loading="lazy" />
  </span>
);

/**
 * Company list on the left (a scrollable row on phones), details for the
 * selected job on the right. Arrow keys move between companies.
 */
export default function ExperienceTabs() {
  const initial = (useLocation().state as { job?: string } | null)?.job;
  const [active, setActive] = useState(experience.some((j) => j.id === initial) ? initial! : experience[0].id);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const job = experience.find((j) => j.id === active)!;
  const idx = experience.indexOf(job);

  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (idx + d + experience.length) % experience.length;
    setActive(experience[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <>
      <Reveal className="career-bar">
        <div className="career-track">
          {SPANS.map((s, k) => {
            const j = experience.find((x) => x.id === s.id)!;
            return (
              <button
                key={k}
                className={`career-span ${s.lane ? "lane1" : ""} ${s.to - s.from < 0.4 ? "tiny" : ""} ${active === s.id ? "on" : ""}`}
                style={{ left: `${pct(s.from)}%`, width: `${pct(s.to) - pct(s.from)}%`, top: `${5 + s.lane * 29}px`, ["--c" as string]: j.color }}
                onClick={() => setActive(s.id)}
                title={`${j.short} · ${j.dates}`}
                aria-label={`${j.short}, ${j.dates}`}
              >
                <img src={`/logos/${j.logo}`} alt="" className="span-logo" />
                {s.to - s.from > 0.6 && <span>{j.short}</span>}
              </button>
            );
          })}
        </div>
        <div className="career-years" aria-hidden="true">
          {Array.from({ length: END - START }, (_, i) => (
            <span key={i} style={{ left: `${pct(START + i)}%` }}>{START + i}</span>
          ))}
        </div>
      </Reveal>

      <Reveal className="xp">
        <div className="xp-tabs" role="tablist" aria-label="Companies" aria-orientation="vertical" onKeyDown={onKey}>
          {experience.map((j, i) => (
            <button
              key={j.id}
              ref={(el) => (tabs.current[i] = el)}
              role="tab"
              id={`tab-${j.id}`}
              aria-selected={active === j.id}
              aria-controls={`panel-${j.id}`}
              tabIndex={active === j.id ? 0 : -1}
              className={`xp-tab ${active === j.id ? "on" : ""}`}
              style={{ ["--c" as string]: j.color }}
              onClick={() => setActive(j.id)}
            >
              <Logo src={j.logo} alt="" className="sm" />
              <span className="xp-tab-text">
                <span className="xp-tab-name">{j.short}</span>
                <span className="xp-tab-dates">{j.dates}</span>
              </span>
              {active === j.id && <motion.span layoutId="xp-indicator" className="xp-indicator" />}
            </button>
          ))}
        </div>

        <div className="xp-panel-wrap">
          <AnimatePresence mode="wait">
            <motion.div
              key={job.id}
              role="tabpanel"
              id={`panel-${job.id}`}
              aria-labelledby={`tab-${job.id}`}
              className="xp-panel"
              style={{ ["--c" as string]: job.color }}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
            >
              <div className="xp-head">
                <Logo src={job.logo} alt={job.company} />
                <div>
                  <h3>{job.company}</h3>
                  <div className="job-role">{job.role}</div>
                  <div className="xp-meta">
                    {job.dates} · {job.location}
                  </div>
                </div>
              </div>
              <p className="job-summary">{job.summary}</p>
              {job.groups?.map((g, gi) => (
                <div className="job-group" key={gi}>
                  {g.title && <h4>{g.title}</h4>}
                  <ul>
                    {g.bullets.map((b) => (
                      <li key={b}>
                        <Emph text={b} />
                      </li>
                    ))}
                  </ul>
                  {job.id === "bloomberg" && g.title === "Bloomberg Query Language" && <TenancyDiagram />}
                </div>
              ))}
              <div className="tags xp-tags">
                {job.tags.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </>
  );
}
