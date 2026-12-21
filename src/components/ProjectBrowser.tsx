import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import type { ProjectCategory } from "../data/types";
import { ProjectCard, Reveal } from "./ui";

const FILTERS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ml", label: "ML & Vision" },
  { id: "cloud", label: "Cloud & Serverless" },
  { id: "nlp", label: "NLP & IR" },
];

/** Filter chips plus the project card grid on Projects; on Home (`featuredOnly`) just the picks and a link to the rest. */
export default function ProjectBrowser({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const [f, setF] = useState<(typeof FILTERS)[number]["id"]>("all");
  if (featuredOnly) {
    const picks = projects.filter((p) => p.featured);
    return (
      <>
        <div className="project-grid">
          {picks.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
        </div>
        <Reveal className="see-all">
          <Link to="/projects/">See all projects →</Link>
        </Reveal>
      </>
    );
  }
  const shown = projects.filter((p) => f === "all" || p.category === f);
  return (
    <>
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
    </>
  );
}
