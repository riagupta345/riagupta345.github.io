import { GitHubIcon } from "../components/Icons";
import ProjectBrowser from "../components/ProjectBrowser";
import { Reveal, SectionHead } from "../components/ui";
import { archive } from "../data/projects";

export default function Projects() {
  return (
    <section className="section page-top">
      <SectionHead kicker="Projects" title="Things I've built.">
        Research and side projects in computer vision, NLP and cloud. Click any card for the details.
      </SectionHead>

      <ProjectBrowser />

      <Reveal>
        <h3 className="sub-head">From the archive</h3>
        <p className="muted">Earlier experiments where I learned ML hands-on: sentiment analysis, face recognition, image classification and segmentation.</p>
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
