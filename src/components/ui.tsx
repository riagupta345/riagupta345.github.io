import { motion, type HTMLMotionProps } from "framer-motion";
import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import type { Job, Project, Stat } from "../data/types";
import { copyText, useCountUp } from "../hooks/hooks";
import { GitHubIcon } from "./Icons";
import ProjectArt from "./ProjectArt";
import { useToast } from "./Toast";

/* ───────── Reveal on scroll ───────── */
export function Reveal({ children, delay = 0, ...rest }: { children: ReactNode; delay?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* ───────── Section heading ───────── */
export function SectionHead({ kicker, title, children }: { kicker: string; title: ReactNode; children?: ReactNode }) {
  return (
    <Reveal className="section-head">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      {children && <p className="section-sub">{children}</p>}
    </Reveal>
  );
}

/* ───────── Stats ───────── */
function StatCard({ s, i }: { s: Stat; i: number }) {
  const { ref, value } = useCountUp(s.value);
  return (
    <Reveal delay={i * 0.06} className="stat">
      <div className="stat-num" ref={ref as React.RefObject<HTMLDivElement>}>
        {s.prefix}
        {value.toLocaleString()}
        <span className="unit">{s.suffix}</span>
      </div>
      <div className="stat-label">{s.label}</div>
    </Reveal>
  );
}
export const StatGrid = ({ stats }: { stats: Stat[] }) => (
  <div className="stats">
    {stats.map((s, i) => (
      <StatCard key={s.label} s={s} i={i} />
    ))}
  </div>
);

/* ───────── Bold the numbers inside a bullet ───────── */
const NUM = /(?<![A-Za-z\d.])(~?\d[\d.,]*(?:–\d+)?(?:K|M)?\+?(?:%|×)?)(?![A-Za-z\d])/g;
export function Emph({ text }: { text: string }) {
  const parts = text.split(NUM);
  return <>{parts.map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p))}</>;
}

/* ───────── Experience card ───────── */
export function JobCard({ job, defaultOpen = false, index = 0 }: { job: Job; defaultOpen?: boolean; index?: number }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <Reveal delay={index * 0.05} className="job" style={{ ["--c" as string]: job.color }}>
      <span className="job-dot" />
      <div className="job-card">
        <div className="job-top">
          <div className="job-logo">{job.logo}</div>
          <div className="job-head">
            <h3>{job.company}</h3>
            <div className="job-role">{job.role}</div>
          </div>
          <div className="job-meta">
            {job.dates}
            <br />
            {job.location}
          </div>
        </div>
        <p className="job-summary">{job.summary}</p>
        {job.groups && (
          <motion.div
            initial={false}
            animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            style={{ overflow: "hidden" }}
          >
            {job.groups.map((g, gi) => (
              <div className="job-group" key={gi}>
                {g.title && <h4>{g.title}</h4>}
                <ul>
                  {g.bullets.map((b) => (
                    <li key={b}>
                      <Emph text={b} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        )}
        <div className="job-foot">
          <div className="tags">
            {job.tags.map((t) => (
              <span className="tag" key={t}>{t}</span>
            ))}
          </div>
          {job.groups && (
            <button className="toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              {open ? "Less" : "Details"} <span className={`arr ${open ? "up" : ""}`}>▾</span>
            </button>
          )}
        </div>
      </div>
    </Reveal>
  );
}

/* ───────── Project card (spotlight follows cursor) ───────── */
export function ProjectCard({ p, index = 0 }: { p: Project; index?: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
    >
      <Link to={`/projects/${p.slug}`} className="project" ref={ref} onMouseMove={onMove}>
        <div className="p-art">
          <ProjectArt kind={p.art} />
        </div>
        <div className="p-body">
          <span className="p-date">
            {p.dates}
            {p.repo && (
              <span className="p-gh" title="Code on GitHub">
                <GitHubIcon size={13} />
              </span>
            )}
          </span>
          <h3>{p.title}</h3>
          <p className="p-short">{p.short}</p>
          <div className="tags">
            {p.stack.slice(0, 4).map((t) => (
              <span className="tag" key={t}>{t}</span>
            ))}
          </div>
          <span className="p-more">Read more →</span>
        </div>
      </Link>
    </motion.div>
  );
}

/* ───────── Skills ───────── */
const SKILL_ICONS = ["</>", "≋", "☁", "◉"];
export const SkillGroups = () => (
  <div className="skill-groups">
    {Object.entries(profile.skills).map(([g, list], i) => (
      <Reveal key={g} delay={i * 0.06} className="skill-group">
        <h3>
          <span className="ico">{SKILL_ICONS[i % SKILL_ICONS.length]}</span>
          {g}
        </h3>
        <div className="skill-list">
          {list.map((s) => (
            <span className="skill" key={s}>{s}</span>
          ))}
        </div>
      </Reveal>
    ))}
  </div>
);

export function Marquee({ words }: { words: string[] }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...words, ...words].map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  );
}

/* ───────── Contact CTA ───────── */
export function ContactCard() {
  const toast = useToast();
  const copy = async (e: string) => toast((await copyText(e)) ? `Copied ${e} ✓` : e);
  return (
    <section className="section contact" id="contact">
      <Reveal className="contact-card">
        <span className="kicker">Contact</span>
        <h2>
          Let's build something <span className="grad">fast</span>.
        </h2>
        <p>I'm always happy to talk distributed systems, streaming infra, ML platforms, or a great new restaurant.</p>
        <div className="contact-actions">
          {profile.emails.map((e) => (
            <button key={e} className="btn" onClick={() => copy(e)} title="Copy email">
              ✉ {e}
            </button>
          ))}
        </div>
        <div className="contact-actions" style={{ marginTop: 12 }}>
          <a className="btn btn-ghost" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a className="btn btn-ghost" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a className="btn btn-ghost" href={profile.links.resume} target="_blank" rel="noopener noreferrer">Résumé ↗</a>
        </div>
      </Reveal>
    </section>
  );
}
