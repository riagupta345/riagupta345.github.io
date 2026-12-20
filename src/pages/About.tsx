import { Link } from "react-router-dom";
import { Logo } from "../components/ExperienceTabs";
import CareerMap from "../components/CareerMap";
import { ContactCard, Reveal, SectionHead } from "../components/ui";
import { profile } from "../data/profile";

const OFF_ICONS = ["🍜", "🧁", "🧭"];

export default function About() {
  return (
    <>
      <section className="section page-top">
        <SectionHead kicker="About" title="A little more about me." />
        <div className="about-grid">
          <Reveal className="avatar-wrap">
            <div className="avatar">
              {/* Add a photo at public/ria.jpg and it replaces the monogram automatically */}
              <img src="/ria.jpg" alt="Ria Gupta" onError={(e) => e.currentTarget.remove()} />
              <span className="monogram">RG</span>
            </div>
            <div className="avatar-ring" />
            <div className="badges">
              <span className="badge">💼 6+ yrs backend</span>
              <span className="badge">🎓 Columbia MS CS</span>
              <span className="badge">🌐 English · Hindi · French</span>
            </div>
          </Reveal>
          <Reveal className="about-text" delay={0.1}>
            {profile.about.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
            <p className="about-links">
              <Link to="/experience">Experience →</Link>
              <Link to="/projects">Projects →</Link>
              <Link to="/#skills">Skills →</Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <SectionHead kicker="Career path" title="Where I've been." />
        <Reveal>
          <CareerMap />
        </Reveal>
      </section>

      <section className="section">
        <SectionHead kicker="Education" title="Where I learned." />
        <div className="edu-grid">
          {profile.education.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.08} className="edu">
              <div className="edu-head">
                <Logo src={e.logo} alt={`${e.school} logo`} className="edu-logo" />
                <h3>{e.school}</h3>
              </div>
              <div className="deg">{e.degree}</div>
              <div className="meta">
                <span>{e.dates}</span>
                <span className="gpa">{e.detail}</span>
              </div>
              <div className="courses">{e.courses}</div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="sub-head">Honors, awards & publications</h3>
        </Reveal>
        <div className="honors">
          {profile.honors.map((h, i) => {
            const body = (
              <>
                <div className="ico">{h.link ? "📄" : "★"}</div>
                <div>
                  <h4>{h.title}{h.link && <span className="ext"> ↗</span>}</h4>
                  {h.text && <p>{h.text}</p>}
                </div>
              </>
            );
            return (
              <Reveal key={h.title} delay={i * 0.05}>
                {h.link ? (
                  <a className="honor" href={h.link} target="_blank" rel="noopener noreferrer">{body}</a>
                ) : (
                  <div className="honor">{body}</div>
                )}
              </Reveal>
            );
          })}
        </div>

        <div className="mini-grid">
          <Reveal className="mini">
            <h4>Certifications</h4>
            <ul>
              {profile.certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="mini" delay={0.08}>
            <h4>Languages</h4>
            {profile.languages.map((l) => (
              <div className="lang" key={l.name}>
                <div className="lang-top">
                  <span>{l.name}</span>
                  <span>{l.level}</span>
                </div>
                <div className="bar">
                  <i style={{ width: `${l.pct}%` }} />
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <SectionHead kicker="Off the clock" title="When I'm not shipping code." />
        <div className="off-grid">
          {profile.offTheClock.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.08} className="off-card">
              <span className="off-ico" aria-hidden="true">{OFF_ICONS[i % OFF_ICONS.length]}</span>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCard />
    </>
  );
}
