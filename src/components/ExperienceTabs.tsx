import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useMediaQuery } from "../hooks/hooks";
import { experience } from "../data/experience";
import CareerMap, { cityName, JOB_CITY } from "./CareerMap";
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

type Job = (typeof experience)[number];

/** Summary, bullet groups and tags for one job (shared by the desktop panel and the phone timeline). */
function JobBody({ job }: { job: Job }) {
  return (
    <>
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
    </>
  );
}

/** Phones: a vertical timeline; tapping a job expands its details right under it. */
function MobileTimeline({ initial }: { initial: string }) {
  const [open, setOpen] = useState<string | null>(initial);
  const rows = useRef<Record<string, HTMLButtonElement | null>>({});
  const toggle = (id: string) => {
    const next = open === id ? null : id;
    setOpen(next);
    // After the previous entry collapses, bring the tapped one to the top if it moved off-screen.
    if (next)
      setTimeout(() => {
        const el = rows.current[id];
        if (el && el.getBoundingClientRect().top < 70) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 320);
  };
  const city = JOB_CITY[open ?? initial];
  return (
    <>
    {/* Map on top: the open job's city is lit up */}
    <div className="xp-map xp-map-mobile" aria-hidden="true">
      <CareerMap caption={false} active={city} />
      <p className="xp-map-note">
        <span className="dot" /> {cityName(city)} · {experience.filter((j) => JOB_CITY[j.id] === city).map((j) => j.short).join(", ")}
      </p>
    </div>
    <div className="xp-list xp-timeline xp-home xp-mobile">
      {experience.map((j) => {
        const isOpen = open === j.id;
        return (
          <div key={j.id} style={{ ["--c" as string]: j.color }}>
            <button
              ref={(el) => (rows.current[j.id] = el)}
              className={`xp-row ${isOpen ? "lit" : ""}`}
              aria-expanded={isOpen}
              aria-controls={`acc-${j.id}`}
              onClick={() => toggle(j.id)}
            >
              <Logo src={j.logo} alt={j.company} />
              <span className="xp-row-main">
                <span className="xp-row-co">{j.company}</span>
                <span className="xp-row-role">{j.role}</span>
              </span>
              <span className="xp-row-dates">{j.dates} · {j.location}</span>
              <span className={`xp-row-arrow xp-chev ${isOpen ? "open" : ""}`} aria-hidden="true">⌄</span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`acc-${j.id}`}
                  className="xp-acc"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28 }}
                >
                  <div className="xp-acc-inner">
                    <JobBody job={j} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
    </>
  );
}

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
  const phone = useMediaQuery("(max-width: 760px)");

  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (idx + d + experience.length) % experience.length;
    setActive(experience[next].id);
    tabs.current[next]?.focus();
  };

  if (phone) return <MobileTimeline initial={active} />;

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
              <JobBody job={job} />
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </>
  );
}
