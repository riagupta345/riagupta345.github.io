import type { Job } from "./types";

export const experience: Job[] = [
  {
    id: "bloomberg",
    company: "Bloomberg",
    color: "#8b7cff",
    logo: "bloomberg.svg",
    short: "Bloomberg",
    role: "Software Engineer · Sell-Side Risk Reporting",
    dates: "Feb 2023 – Present",
    location: "New York, NY",
    summary:
      "Owner and primary SME of the Reporting & BQL risk-data workflows. Backup lead for a team of 7, making technical & prioritization calls and mentoring engineers.",
    groups: [
      {
        title: "Reporting Platform",
        bullets: [
          "Spearheaded cross-team re-architecture of 3 client-facing reporting workflows (~100K runs/month, 270+ firms) from legacy Solaris to a central platform; built data-acquisition services in C++, Avro, S3 with secure credential management",
          "Delivered a first-cut POC for the highest-volume workflow (4.4K runs/day) and migrated a key report for a flagship client, making us the first team live on the platform",
          "Retired ~8.6K zombie runs/week: volume −32%, timeouts −49%, CPU time −20%",
          "Enabled ~85% cut in data-fetch workers and ~15% faster p90 fragment time by prioritizing low-latency online systems",
          "Led deprecation & migration of legacy reporting capabilities, coordinating client transitions with product, sales & account management",
        ],
      },
      {
        title: "Bloomberg Query Language",
        bullets: [
          "Conceived & architected multi-tenant isolation for a shared query microservice (300K requests/day) so high-volume clients can't degrade shared capacity",
          "Prototyped per-client service instances, configurable usage-tiered scaling and async request routing via a gateway",
          "Doubled risk-data field coverage by integrating more sources",
        ],
      },
      {
        title: "Core Backend",
        bullets: [
          "Modernized C++ data retrieval with a cache-first, multithreaded design, cutting latency 91–99%",
          "Integrated services with Kafka & Redis pipelines processing 28M+ & 35M+ updates/day for ~1,650 firms",
          "Introduced Behavior-Driven Development and an automated test framework across 5 workflows",
          "Owned 3 workstreams, championed AI tools, led on-call and cut KTLO toil ~36%",
        ],
      },
    ],
    tags: ["C++", "Python", "Kafka", "Redis", "Avro", "S3", "BDD"],
  },
  {
    id: "columbia",
    company: "Columbia University",
    color: "#60a5fa",
    logo: "columbia.svg",
    short: "Columbia TA",
    role: "Graduate Teaching Assistant ×2",
    dates: "Jan 2022 – Dec 2022",
    location: "New York, NY",
    summary:
      "TA for Advanced Software Engineering (COMS W4156, Prof. Gail Kaiser) and AI in Public Policy (SIPA INAF U6009, Prof. Sameer Maskey). Mentored students' ML projects, held office hours and helped write ML code for real policy use cases.",
    tags: ["Teaching", "Software Engineering", "ML"],
  },
  {
    id: "salesforce",
    company: "Salesforce",
    color: "#38bdf8",
    logo: "salesforce.svg",
    short: "Salesforce (intern)",
    role: "Software Engineer Intern · Observability Realtime Analytics",
    dates: "May 2022 – Aug 2022",
    location: "San Francisco, CA",
    summary:
      "Built an automated Druid data-management pipeline for customer onboarding onto the real-time OLAP Events platform.",
    groups: [
      {
        bullets: [
          "Python pipeline using Apache Druid REST APIs to create datasources, update retention policies and run segment compaction",
          "Cut manual effort 10× and deployment time 6×",
        ],
      },
    ],
    tags: ["Python", "Apache Druid", "REST", "OLAP"],
  },
  {
    id: "samsung",
    company: "Samsung Research",
    color: "#6b8cff",
    logo: "samsung.svg",
    short: "Samsung",
    role: "Software Engineer → Senior Engineer · Bixby Server Platform",
    dates: "Jun 2019 – Jul 2021",
    location: "Bengaluru, India",
    summary: "Voice Intelligence R&D, at the intersection of cloud and ML, on the platform behind Bixby, Samsung's voice assistant.",
    groups: [
      {
        title: "Senior Engineer · Mar 2021 – Jul 2021",
        bullets: [
          "Designed a containerized Java + Kubernetes integration-testing tool for Bixby's data-sync service: 25+ critical bugs caught, 150+ engineer-hours saved",
          "Built a containerized Java client to probe the Bixby 2.0 Frontend Gateway, deployed on Azure AKS",
          "Contributed to Indian English support in Bixby for millions of users",
        ],
      },
      {
        title: "Software Engineer · Jun 2019 – Mar 2021",
        bullets: [
          "Led a POC for an in-house AI platform hosting & serving ML models on K8s, using knowledge distillation for incremental adaptation (nominated for Samsung Best Paper Award)",
          "Queue-migration POC adding job prioritization and horizontal/vertical concurrency",
          "Logging infrastructure for the Bixby 2.0 Gateway with FluentD, Prometheus, Sumo Logic",
          "Dockerized modules and deployed with Helm: +50% deployment efficiency. 75% annual savings from resizing & migrating TTS AWS instances",
          "Next Flagship Ideathon finalist (pitched to Samsung India's MD) and named the team's 'Ideation Champion'",
        ],
      },
    ],
    tags: ["Java", "Kubernetes", "Helm", "AWS", "FluentD", "ML Serving"],
  },
  {
    id: "samsung-intern",
    company: "Samsung Research",
    color: "#a78bfa",
    logo: "samsung.svg",
    short: "Samsung (intern)",
    role: "Summer Intern · Communications R&D",
    dates: "May 2018 – Jul 2018",
    location: "Bengaluru, India",
    summary:
      "Brought 360° video calling to Samsung's media-verification app: wired the 360° camera to the Samsung Video Engine and built rectangular & spherical panoramas from fisheye video in real time.",
    tags: ["Java", "Android", "Video"],
  },
];
