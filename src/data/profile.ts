import type { Profile } from "./types";

export const profile: Profile = {
  name: "Ria Gupta",
  location: "NYC-based · open to the Bay Area",
  headline: "Software Engineer @ Bloomberg",
  roles: [
    "backend software engineer",
    "distributed systems builder",
    "latency & scale optimizer",
    "builder who mentors & leads",
    "backend engineer with ML roots",
  ],
  tagline:
    "I build multi-tenant distributed systems, real-time streaming pipelines and low-latency services in C++, Python & Java. Currently building risk-reporting systems at Bloomberg.",
  about: [
    "I'm a backend software engineer with 6 years of experience building large-scale systems, from real-time voice platforms serving millions of users at Samsung Research to client-facing risk reporting at Bloomberg.",
    "At Bloomberg I own the Reporting & Bloomberg Query Language risk-data workflows. I re-architected a reporting product onto a new platform, designed multi-tenant isolation for a shared query service, drove capacity optimizations that cut resource usage, and redesigned C++ data retrieval to cut latency by 91–99%.",
    "Earlier, on Samsung's Bixby Platform team, I worked at the intersection of cloud and ML, where models and distributed real-time services ran together under heavy load. I hold an M.S. in Computer Science (Machine Learning) from Columbia. I care about strong testing, clean migrations and mentoring engineers.",
  ],
  emails: ["riagupta345@gmail.com"],
  links: {
    linkedin: "https://www.linkedin.com/in/ria-gupta",
    github: "https://github.com/riagupta345",
    resume: "https://drive.google.com/file/d/16u7qvBpK4F3-0kqWHW6S-PqaopZZw6mL/view?usp=sharing",
  },

  stats: [
    { value: 6, suffix: "+ yrs", label: "building backend systems" },
    { value: 300, suffix: "K/day", label: "requests through a service I re-architected" },
    { value: 35, suffix: "M+/day", label: "Redis updates in pipelines I integrated" },
    { value: 99, suffix: "%", prefix: "91–", label: "latency cut by redesigning C++ data retrieval" },
    { value: 1650, suffix: "", prefix: "~", label: "firms served by my pipelines" },
    { value: 36, suffix: "%", prefix: "~", label: "KTLO toil cut on my team" },
  ],

  skills: {
    Languages: [
      { name: "C++", icon: "cplusplus.svg" }, { name: "Python", icon: "python.svg" }, { name: "Java", icon: "java.svg" },
      { name: "TypeScript", icon: "typescript.svg" }, { name: "JavaScript", icon: "javascript.svg" }, { name: "SQL", icon: "sql.svg" },
    ],
    "Frameworks & Practices": [
      { name: "Node.js", icon: "nodejs.svg" }, { name: "Flask", icon: "flask.svg" }, { name: "BDD", icon: "bdd.svg" },
      { name: "REST APIs", icon: "rest.svg" }, { name: "PyTorch", icon: "pytorch.svg" },
      { name: "TensorFlow", icon: "tensorflow.svg" }, { name: "Keras", icon: "keras.svg" },
    ],
    "Streaming & Real-time": [
      { name: "Kafka", icon: "apachekafka.svg" }, { name: "Redis", icon: "redis.svg" }, { name: "Apache Druid", icon: "apachedruid.svg" },
      { name: "Avro", icon: "avro.svg" },
    ],
    "Databases & Search": [
      { name: "PostgreSQL", icon: "postgresql.svg" }, { name: "MySQL", icon: "mysql.svg" }, { name: "MongoDB", icon: "mongodb.svg" },
      { name: "DynamoDB", icon: "dynamodb.svg" }, { name: "Elasticsearch", icon: "elasticsearch.svg" }, { name: "Neo4j", icon: "neo4j.svg" },
    ],
    "Cloud & Infrastructure": [
      { name: "AWS", icon: "amazonwebservices.svg" }, { name: "GCP", icon: "googlecloud.svg" }, { name: "Docker", icon: "docker.svg" },
      { name: "Kubernetes", icon: "kubernetes.svg" }, { name: "Helm", icon: "helm.svg" }, { name: "Linux", icon: "linux.png" },
      { name: "HAProxy", icon: "haproxy.png" },
    ],
    "CI/CD & Observability": [
      { name: "Jenkins", icon: "jenkins.svg" }, { name: "CircleCI", icon: "circleci.svg" }, { name: "Prometheus", icon: "prometheus.svg" },
      { name: "ELK Stack", icon: "elasticsearch.svg" }, { name: "FluentD", icon: "fluentd.svg" }, { name: "Sumo Logic", icon: "sumologic.svg" },
    ],
  },

  education: [
    {
      school: "Columbia University",
      logo: "columbia.svg",
      degree: "M.S. Computer Science · Machine Learning",
      dates: "Sep 2021 – Dec 2022",
      detail: "GPA 4.09 / 4.00",
      courses: "Cloud Computing & Big Data · Advanced Databases & IR · Practical DL Systems Performance · NLP",
    },
    {
      school: "Delhi Technological University",
      logo: "dtu.png",
      degree: "B.Tech Software Engineering",
      dates: "Aug 2015 – May 2019",
      detail: "GPA 9.24 / 10 · Top 5%",
      courses: "Algorithms · Databases · Operating Systems · Data Warehousing & Mining · AI",
    },
  ],

  honors: [
    { title: "Ideation Champion", text: "Bixby Platform team, Samsung, for contributions to innovation" },
    { title: "Samsung Best Paper Award nominee", text: "In-house AI platform for ML model hosting & inference" },
    { title: "Microsoft Codess Travel Grant", text: "One of 45 recipients from 1,200+ applicants across India (2017)" },
    { title: "Winner, Microsoft Codess Product Ideathon", text: "1st place among 45 women from across India, Microsoft IDC Hyderabad (2017)" },
    { title: "Principal's Gold Medal", text: "Academic excellence, 7 consecutive years, Delhi Public School R.K. Puram" },
    { title: "Gold Medal, Level 3 French Olympiad", text: "Awarded by the Embassy of France in India (2013)" },
    {
      title: "IEEE publication",
      text: "Evaluation and Customization of Community Detection Algorithms in Large Social Networks",
      link: "https://ieeexplore.ieee.org/document/8487507",
    },
  ],

  certifications: [
    "Building RESTful APIs with Flask · LinkedIn, 2022",
    "Convolutional Neural Networks · Coursera, 2020",
    "Neural Networks and Deep Learning · Coursera, 2020",
    "Machine Learning · Coursera, 2019",
  ],
  languages: [
    { name: "English", level: "Native", pct: 100 },
    { name: "Hindi", level: "Native", pct: 100 },
    { name: "French", level: "Elementary", pct: 30 },
  ],

  offTheClock: [
    { title: "Food critic (unofficial)", text: "Trying new places and reviewing every bite, honestly and in detail." },
    { title: "Baker", text: "Weekend experiments in the oven, with varying degrees of success." },
    { title: "Traveller", text: "Exploring new cities and planning detailed itineraries, down to the best-value flights and hotels." },
  ],
};
