import { motion, type HTMLMotionProps } from "framer-motion";
import { useRef, type ReactNode, Fragment } from "react";
import { Link, useLocation } from "react-router-dom";
import { profile } from "../data/profile";
import type { Project, Stat } from "../data/types";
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
export function SectionHead({
  kicker,
  title,
  children,
  to,
  more = "Full page",
}: {
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
  /** When set, shows a "more →" pill linking to this section's full page. */
  to?: string;
  more?: string;
}) {
  return (
    <Reveal className="section-head">
      <span className="kicker">{kicker}</span>
      <div className="section-title-row">
        <h2>{title}</h2>
        {to && (
          <Link to={to} className="section-more" aria-label={more} title={more}>
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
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

export function Marquee({ words }: { words: string[] }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[...words, ...words].map((w, i) => (
          <Fragment key={i}>
            <span>{w}</span>
            <i className="marquee-dot" />
          </Fragment>
        ))}
      </div>
    </div>
  );
}

/* ───────── Contact CTA ───────── */
export function ContactCard() {
  const toast = useToast();
  const copy = async (e: string) => toast((await copyText(e)) ? `Copied ${e} ✓` : e);
  const pathname = useLocation().pathname.replace(/\/$/, "");
  return (
    <section className="section contact" id="contact">
      <Reveal className="contact-card">
        <span className="kicker">Contact</span>
        <h2>
          Let's build something <span className="grad">together</span>.
        </h2>
        <p>I'm always happy to talk distributed systems, streaming infra, ML platforms, or a great new restaurant.</p>
        <p className="contact-loc">NYC-based · open to the Bay Area</p>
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
        {pathname === "" /* Home only */ && (
          <Link to="/about" className="contact-more">
            More about me <span aria-hidden="true">→</span>
          </Link>
        )}
      </Reveal>
    </section>
  );
}
