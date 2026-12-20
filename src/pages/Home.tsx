import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import NetworkCanvas from "../components/NetworkCanvas";
import Terminal, { type TerminalHandle } from "../components/Terminal";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../components/Icons";
import Toolbox from "../components/Toolbox";
import { ContactCard, Emph, Marquee, ProjectCard, Reveal, SectionHead, StatGrid } from "../components/ui";
import { experience } from "../data/experience";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { useTypewriter } from "../hooks/hooks";

const WORDS = ["distributed systems", "streaming", "low latency", "multi-tenancy", "C++", "Kafka", "ML platforms", "clean migrations", "mentoring"];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] as const },
});

export default function Home() {
  const role = useTypewriter(profile.roles);
  const term = useRef<TerminalHandle>(null);
  const current = experience[0];
  const featured = projects.filter((p) => p.featured);

  // Backtick focuses the terminal
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "`" && !/INPUT|TEXTAREA/.test(t.tagName)) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => term.current?.focus(), 300);
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  return (
    <>
      <section className="hero">
        <NetworkCanvas />
        <div className="hero-inner">
          <div className="hero-text">
            <motion.p className="eyebrow" {...fadeUp(0)}>
              <span className="pulse" /> {profile.headline}
            </motion.p>
            <motion.h1 {...fadeUp(0.08)}>
              Hi, I'm <span className="grad">{profile.name}</span>.
            </motion.h1>
            <motion.h2 className="role-line" {...fadeUp(0.16)}>
              I'm a <span className="role">{role}</span>
              <span className="caret">▍</span>
            </motion.h2>
            <motion.p className="tagline" {...fadeUp(0.24)}>
              {profile.tagline}
            </motion.p>
            <motion.div className="hero-cta" {...fadeUp(0.32)}>
              <Link to="/experience" className="btn">See my work</Link>
              <a href="#contact" className="btn btn-ghost">Say hello</a>
            </motion.div>
            <motion.div className="socials" {...fadeUp(0.4)}>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href={`mailto:${profile.emails[1]}`} aria-label="Email"><MailIcon /></a>
            </motion.div>
          </div>
          <motion.div
            className="terminal-wrap"
            initial={{ opacity: 0, y: 30, rotateY: -14 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <Terminal ref={term} />
          </motion.div>
        </div>
        <a href="#numbers" className="scroll-cue" aria-label="Scroll down">
          <span className="scroll-text">scroll</span>
          <span className="scroll-arrow" aria-hidden="true">↓</span>
        </a>
      </section>

      <section className="section" id="numbers">
        <SectionHead kicker="By the numbers" title="Systems at scale, measured." />
        <StatGrid stats={profile.stats} />
      </section>

      <section className="section" id="skills">
        <SectionHead kicker="Toolbox" title="What I work with." />
        <Toolbox />
      </section>

      <section className="section">
        <SectionHead kicker="Right now" title={<>Building risk infrastructure at <span className="grad">Bloomberg</span>.</>} />
        <div className="now-grid">
          {current.groups!.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08} className="now-card" style={{ ["--c" as string]: current.color }}>
              <h3>{g.title}</h3>
              <p>
                <Emph text={g.bullets[0]} />
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal className="center">
          <Link to="/experience" className="btn btn-ghost">Full experience timeline →</Link>
        </Reveal>
      </section>

      <section className="section">
        <SectionHead kicker="Selected work" title="Things I've built." />
        <div className="project-grid two">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i} />
          ))}
        </div>
        <Reveal className="center">
          <Link to="/projects" className="btn btn-ghost">All {projects.length} projects →</Link>
        </Reveal>
      </section>

      <Marquee words={WORDS} />
      <ContactCard />
    </>
  );
}
