import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { GitHubIcon } from "../components/Icons";
import ProjectArt from "../components/ProjectArt";
import { Reveal } from "../components/ui";
import { projects } from "../data/projects";
import NotFound from "./NotFound";

const CAT = { ml: "ML & Vision", nlp: "NLP & IR", cloud: "Cloud & Serverless" } as const;

export default function ProjectDetail() {
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx < 0) return <NotFound />;
  const p = projects[idx];
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <article className="section page-top project-detail">
      <Link to="/projects" className="back">← All projects</Link>

      <div className="pd-head">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="pd-meta">
            <span className="chip active small">{CAT[p.category]}</span>
            <span className="p-date">{p.dates}</span>
            {p.context && <span className="muted">· {p.context}</span>}
          </div>
          <h1>{p.title}</h1>
          <p className="pd-short">{p.short}</p>
          {p.collaborators && (
            <p className="pd-collab">
              Built together with{" "}
              {p.collaborators.map((c, i) => (
                <span key={c.url}>
                  {i > 0 && ", "}
                  <a href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a>
                </span>
              ))}
            </p>
          )}
          {p.repo ? (
            <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer">
              <GitHubIcon size={16} /> View code on GitHub
            </a>
          ) : (
            <span className="muted small-note">Code not public</span>
          )}
        </motion.div>
        <motion.div
          className="pd-art"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <ProjectArt kind={p.art} />
        </motion.div>
      </div>

      <div className="pd-highlights">
        {p.highlights.map((h, i) => (
          <Reveal key={h.label} delay={i * 0.06} className="pd-hl">
            <div className="pd-hl-v">{h.value}</div>
            <div className="pd-hl-l">{h.label}</div>
          </Reveal>
        ))}
      </div>

      <div className="pd-body">
        <Reveal className="pd-section">
          <h2>What I did</h2>
          <ul className="pd-list">
            {p.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="pd-section pd-side" delay={0.1}>
          <h2>Stack</h2>
          <div className="skill-list">
            {p.stack.map((s) => (
              <span className="skill" key={s}>{s}</span>
            ))}
          </div>
        </Reveal>
      </div>

      <nav className="pd-nav" aria-label="More projects">
        <Link to={`/projects/${prev.slug}`} className="pd-nav-link">
          <span className="muted">← Previous</span>
          <span>{prev.title}</span>
        </Link>
        <Link to={`/projects/${next.slug}`} className="pd-nav-link right">
          <span className="muted">Next →</span>
          <span>{next.title}</span>
        </Link>
      </nav>
    </article>
  );
}
