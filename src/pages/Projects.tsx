import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { GitHubIcon } from "../components/Icons";
import { ProjectCard, Reveal, SectionHead } from "../components/ui";
import { archive, projects } from "../data/projects";
import type { ProjectCategory } from "../data/types";

const FILTERS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ml", label: "ML & Vision" },
  { id: "cloud", label: "Cloud & Serverless" },
  { id: "nlp", label: "NLP & IR" },
];

export default function Projects() {
  const [f, setF] = useState<(typeof FILTERS)[number]["id"]>("all");
  const shown = projects.filter((p) => f === "all" || p.category === f);
  return (
    <section className="section page-top">
      <SectionHead kicker="Projects" title="Things I've built.">
        Research and side projects in computer vision, NLP and cloud. Click any card for the details.
      </SectionHead>

      <Reveal className="filters" role="tablist" aria-label="Filter projects">
        {FILTERS.map((x) => (
          <button key={x.id} role="tab" aria-selected={f === x.id} className={`chip ${f === x.id ? "active" : ""}`} onClick={() => setF(x.id)}>
            {x.label}
            <span className="chip-count">{x.id === "all" ? projects.length : projects.filter((p) => p.category === x.id).length}</span>
          </button>
        ))}
      </Reveal>

      <div className="project-grid">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
        </AnimatePresence>
      </div>

      <Reveal>
        <h3 className="sub-head">From the archive</h3>
        <p className="muted">Earlier ML experiments that are on my GitHub.</p>
      </Reveal>
      <div className="archive">
        {archive.map((a, i) => (
          <Reveal key={a.name} delay={i * 0.05}>
            <a className="archive-item" href={a.url} target="_blank" rel="noopener noreferrer">
              <GitHubIcon size={16} />
              <span className="archive-name">{a.name}</span>
              <span className="archive-desc">{a.description}</span>
              <span className="archive-arrow">↗</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
