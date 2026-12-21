import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import NetworkCanvas from "../components/NetworkCanvas";
import Terminal, { type TerminalHandle } from "../components/Terminal";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../components/Icons";
import Toolbox from "../components/Toolbox";
import { Logo } from "../components/ExperienceTabs";
import CareerMap, { JOB_CITY, cityName, type City } from "../components/CareerMap";
import ProjectBrowser from "../components/ProjectBrowser";
import { ContactCard, Marquee, Reveal, SectionHead, StatGrid } from "../components/ui";
import { experience } from "../data/experience";
import { profile } from "../data/profile";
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
  // Two-way link between the job list and the map: hover a job to light its city, or a city to light its jobs.
  const [hover, setHover] = useState<string | null>(null);
  const [hoverCity, setHoverCity] = useState<City | null>(null);
  const mapCity: City = hoverCity ?? JOB_CITY[hover ?? experience[0].id];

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
              <span className="socials">
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a href={`mailto:${profile.emails[0]}`} aria-label="Email"><MailIcon /></a>
              </span>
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

      <section className="section">
        <SectionHead kicker="Experience" title="Where I've worked." to="/experience" more="Experience page" />
        <Reveal className="xp-map" aria-hidden="true">
          <CareerMap caption={false} active={mapCity} onHover={setHoverCity} />
          <p className="xp-map-note">
            <span className="dot" /> {cityName(mapCity)} · {experience.filter((j) => JOB_CITY[j.id] === mapCity).map((j) => j.short).join(", ")}
          </p>
        </Reveal>
        <div className="xp-list xp-timeline xp-home" onMouseLeave={() => setHover(null)}>
          {experience.map((j, i) => (
            <Reveal key={j.id} delay={i * 0.05}>
              <Link
                to="/experience"
                state={{ job: j.id }}
                className={`xp-row ${hoverCity && JOB_CITY[j.id] === hoverCity ? "lit" : ""}`}
                style={{ ["--c" as string]: j.color }}
                onMouseEnter={() => setHover(j.id)}
                onFocus={() => setHover(j.id)}
              >
                <Logo src={j.logo} alt={j.company} />
                <span className="xp-row-main">
                  <span className="xp-row-co">{j.company}</span>
                  <span className="xp-row-role">{j.role}</span>
                </span>
                <span className="xp-row-dates">{j.dates} · {j.location}</span>
                <span className="xp-row-arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <SectionHead kicker="Toolbox" title="What I work with." to="/skills" more="Skills page" />
        <Toolbox />
      </section>

      <section className="section">
        <SectionHead kicker="Projects" title="Things I've built." to="/projects" more="Projects page" />
        <ProjectBrowser featuredOnly />
      </section>

      <section className="section">
        <SectionHead kicker="About" title="A little about me." to="/about" more="About page" />
        <Reveal className="home-about">
          <img className="home-about-photo" src="/ria.jpg" alt="Ria Gupta" />
          <div className="home-about-text">
            <p>
              A software engineer at heart. I'm happiest building backend systems that scale, tackling the hard
              parts of data, and turning slow into fast.
            </p>
            <div className="badges home-about-badges">
              <span className="badge">🎓 Columbia MS CS</span>
              <span className="badge">🌐 English · Hindi · French</span>
              <span className="badge">🍜 Food critic</span>
              <span className="badge">🧁 Baker</span>
              <span className="badge">🧭 Traveller</span>
            </div>
          </div>
        </Reveal>
      </section>

      <Marquee words={WORDS} />

      <ContactCard />
    </>
  );
}
