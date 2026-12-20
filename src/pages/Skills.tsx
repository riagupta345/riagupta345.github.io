import { Link } from "react-router-dom";
import Toolbox from "../components/Toolbox";
import { Reveal, SectionHead } from "../components/ui";

export default function Skills() {
  return (
    <section className="section page-top">
      <SectionHead kicker="Skills" title="What I work with.">
        The languages, data systems and infrastructure I've used to ship production services at Bloomberg, Samsung and Salesforce.
      </SectionHead>
      <Toolbox />
      <Reveal className="about-links skills-links">
        <Link to="/experience">Experience →</Link>
        <Link to="/projects">Projects →</Link>
      </Reveal>
    </section>
  );
}
