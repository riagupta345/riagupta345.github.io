import ExperienceTabs from "../components/ExperienceTabs";
import { ContactCard, SectionHead } from "../components/ui";

export default function Experience() {
  return (
    <>
      <section className="section page-top">
        <SectionHead kicker="Experience" title="Where I've worked.">
          Six years across voice AI, observability and financial risk data. Pick a company, or click the timeline.
        </SectionHead>
        <ExperienceTabs />
      </section>
      <ContactCard />
    </>
  );
}
