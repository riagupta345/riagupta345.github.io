import { ContactCard, JobCard, Reveal, SectionHead } from "../components/ui";
import { experience } from "../data/experience";

const SPANS = [
  { label: "Samsung Research", from: 2018.4, to: 2021.55, color: "#818cf8" },
  { label: "Columbia M.S.", from: 2021.7, to: 2022.95, color: "#60a5fa" },
  { label: "Salesforce", from: 2022.4, to: 2022.65, color: "#38bdf8" },
  { label: "Bloomberg", from: 2023.1, to: 2027, color: "#f59e0b" },
];
const START = 2018, END = 2027;
const pct = (y: number) => ((y - START) / (END - START)) * 100;

export default function Experience() {
  return (
    <>
      <section className="section page-top">
        <SectionHead kicker="Experience" title="Where I've worked.">
          Six years across voice AI, observability and financial risk data, from intern to de facto team lead.
        </SectionHead>

        <Reveal className="career-bar" aria-label="Career timeline 2018 to today">
          <div className="career-track">
            {SPANS.map((s) => (
              <div
                key={s.label}
                className="career-span"
                style={{ left: `${pct(s.from)}%`, width: `${pct(s.to) - pct(s.from)}%`, background: s.color }}
                title={s.label}
              >
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <div className="career-years">
            {Array.from({ length: END - START }, (_, i) => (
              <span key={i} style={{ left: `${pct(START + i)}%` }}>{START + i}</span>
            ))}
          </div>
        </Reveal>

        <div className="timeline">
          {experience.map((j, i) => (
            <JobCard key={j.id} job={j} index={i} defaultOpen={i === 0} />
          ))}
        </div>
      </section>
      <ContactCard />
    </>
  );
}
