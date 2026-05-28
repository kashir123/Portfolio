// Single source of truth for site content.
// Pulled from Kashir Waseem's CV — every claim here must match the CV.

export type WorkItem = {
  n: string;
  title: string;
  client: string;
  year: string;
  tags: readonly string[];
  summary: string;
  role: string;
  impact: string;
  stack: readonly string[];
};

export type Service = { n: string; title: string; body: string };
export type ProcessStep = { n: string; title: string; body: string };
export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  placeholder?: boolean;
};
export type Metric = { k: string; v: string };

export type ExperienceEntry = {
  year: string;
  role: string;
  org: string;
  where: string;
  notes: readonly string[];
};

export type PortfolioData = {
  name: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  available: string;
  intro: string;
  shortIntro: string;
  work: readonly WorkItem[];
  services: readonly Service[];
  process: readonly ProcessStep[];
  stack: Readonly<Record<string, readonly string[]>>;
  experience: readonly ExperienceEntry[];
  workedWith: readonly string[];
  testimonials: readonly Testimonial[];
  metrics: readonly Metric[];
};

export const data: PortfolioData = {
  name: "Kashir Waseem",
  role: "Java Developer / Backend Engineer",
  location: "London, UK",
  email: "kashir.waseem116@gmail.com",
  phone: "+44 7961 534472",
  linkedin: "linkedin.com/in/kashir-waseem",
  github: "github.com/kashir123",
  available: "Open to roles",

  intro:
    "Backend-leaning full-stack engineer with three years building customer-facing fintech platforms in regulated banking. MSc Data Science (Distinction). I write Java, Spring Boot, and React — and care about the boring parts: tests, CI, and code review.",

  shortIntro:
    "Backend engineer. Three years in regulated fintech. Java, Spring Boot, React.",

  work: [
     {
      n: "01",
      title: "Retail Banking Components",
      client: "MCB Bank",
      year: "2020—2021",
      tags: ["React", "Tailwind", "Java REST"],
      summary:
        "React component library and Tailwind layouts for MCB's banking app. Built against Java REST APIs with strict security, accessibility, and quality standards from day one.",
      role: "Software Engineer · Frontend + API integration",
      impact: "Reusable component system · WCAG-compliant",
      stack: ["React", "Tailwind", "Java", "REST"],
    },
    {
      n: "02",
      title: "Digital Onboarding Platform",
      client: "Meezan Bank · via Systems Limited",
      year: "2021—2023",
      tags: ["Java", "Spring Boot", "React", "Fintech"],
      summary:
        "Customer-facing onboarding flow used by hundreds of thousands of retail banking customers. Owned features end-to-end: technical design, REST APIs, React UI, and post-launch performance tuning.",
      role: "Software Engineer · End-to-end ownership",
      impact: "100k+ users · 99.9% uptime SLA · Regulated environment",
      stack: ["Java 11", "Spring Boot", "React", "Jest", "Jenkins", "Docker"],
    },
    {
      n: "03",
      title: "Component Architecture & Design System",
      client: "Internal · Systems Limited",
      year: "2022",
      tags: ["Architecture", "Design Systems", "Performance"],
      summary:
        "Pushed the team toward simpler, performant patterns: lazy loading, memoisation, code splitting, and modular architecture. Reduced bundle size and rendering cost across critical onboarding flows.",
      role: "Software Engineer · Architecture contributor",
      impact: "Faster cold-start · Reusable patterns adopted team-wide",
      stack: ["React", "TypeScript", "Webpack", "SonarQube"],
    },
    {
      n: "04",
      title: "Test & CI Discipline",
      client: "Systems Limited · Meezan Bank",
      year: "2021—2023",
      tags: ["Testing", "Jenkins", "Quality"],
      summary:
        "Hands-on with Jest, React Testing Library, and Jenkins pipelines. Strong PR review discipline; mentored less experienced engineers through pair programming and structured feedback.",
      role: "Software Engineer · Quality & mentoring",
      impact: "PR review culture · Mentored 4+ engineers",
      stack: ["Jest", "RTL", "Jenkins", "SonarQube"],
    },
    {
      n: "05",
      title: "MSc Data Science Capstone",
      client: "University of Hertfordshire",
      year: "2023—2025",
      tags: ["ML", "Cloud", "Distributed Systems"],
      summary:
        "Distinction in MSc Data Science. Coursework spanning distributed systems, cloud computing, machine learning, and statistical modelling — adjacent skills now feeding into backend and platform work.",
      role: "MSc · Distinction",
      impact: "Distinction · Cloud + ML coursework",
      stack: ["Python", "GCP", "AWS", "Statistical modelling"],
    },
    // {
    //   n: "05",
    //   title: "MSc Data Science Capstone",
    //   client: "University of Hertfordshire",
    //   year: "2023—2025",
    //   tags: ["ML", "Cloud", "Distributed Systems"],
    //   summary:
    //     "Distinction in MSc Data Science. Coursework spanning distributed systems, cloud computing, machine learning, and statistical modelling — adjacent skills now feeding into backend and platform work.",
    //   role: "MSc · Distinction",
    //   impact: "Distinction · Cloud + ML coursework",
    //   stack: ["Python", "GCP", "AWS", "Statistical modelling"],
    // },
    // {
    //   n: "06",
    //   title: "Teaching & Mentorship",
    //   client: "UET Pakistan",
    //   year: "2019—2020",
    //   tags: ["Teaching", "Mentorship"],
    //   summary:
    //     "Mentored 100+ students through software engineering modules as a Teaching & Research Assistant. The teaching habit carried directly into engineering teams: better PR reviews, clearer documentation, better pair programming.",
    //   role: "Teaching & Research Assistant",
    //   impact: "100+ students mentored",
    //   stack: ["Software Engineering", "Algorithms", "Mentorship"],
    // },
  ],

  services: [
    {
      n: "01",
      title: "Backend systems",
      body: "Java + Spring Boot services. REST APIs, data modelling, integration with banking infrastructure. Regulated-environment hygiene: testing, observability, security review.",
    },
    {
      n: "02",
      title: "Full-stack feature delivery",
      body: "End-to-end ownership: technical design, API, React UI, deploy, monitor. The 'one engineer takes a feature from spec to prod' mode.",
    },
    {
      n: "03",
      title: "Frontend architecture",
      body: "Reusable component libraries, design-system thinking, performance work — lazy loading, memoisation, code splitting. React, TypeScript.",
    },
    {
      n: "04",
      title: "Quality & CI",
      body: "Jest, React Testing Library, Cypress. Jenkins and GitHub Actions pipelines. SonarQube hygiene. PR review culture and mentoring.",
    },
  ],

  process: [
    {
      n: "01",
      title: "Understand",
      body: "Read the spec twice. Talk to product, design, and the on-call engineer. Push back on anything that smells unjustified.",
    },
    {
      n: "02",
      title: "Design",
      body: "Sketch the data model and the API surface first. Component shapes follow. Smallest viable architecture wins.",
    },
    {
      n: "03",
      title: "Build",
      body: "Tested commits, small PRs. Lazy loading and memoisation where measured, not where guessed.",
    },
    {
      n: "04",
      title: "Ship",
      body: "Jenkins pipeline, staged rollout, monitor, fix. Post-launch performance tuning is part of the job, not an afterthought.",
    },
  ],

  stack: {
    Languages: ["Java", "TypeScript", "JavaScript", "Python", "SQL"],
    Backend: ["Spring Boot", "REST APIs", "Microservices"],
    Frontend: ["React", "Hooks", "Context", "Redux patterns", "Tailwind"],
    Testing: ["Jest", "React Testing Library", "Cypress"],
    "CI / Tooling": ["Jenkins", "GitHub Actions", "Docker", "SonarQube"],
    Cloud: ["AWS", "GCP"],
  },

  experience: [
    {
      year: "2023—2025",
      role: "MSc Data Science · Distinction",
      org: "University of Hertfordshire",
      where: "United Kingdom",
      notes: ["Distributed Systems", "Cloud Computing", "Machine Learning"],
    },
    {
      year: "2021—2023",
      role: "Software Engineer",
      org: "Systems Limited — Meezan Bank Project",
      where: "Pakistan · Fintech",
      notes: [
        "Customer-facing React apps for digital onboarding (100k+ users)",
        "End-to-end feature ownership, performance tuning",
        "Mentored juniors through pair programming and PR reviews",
      ],
    },
    {
      year: "2020—2021",
      role: "Software Engineer",
      org: "MCB Bank",
      where: "Pakistan · Banking",
      notes: [
        "React + Tailwind UI on Java REST APIs",
        "Strict security, accessibility, and quality standards",
      ],
    },
    // {
    //   year: "2019—2020",
    //   role: "Teaching & Research Assistant",
    //   org: "UET",
    //   where: "Pakistan",
    //   notes: ["Mentored 100+ students through software engineering modules"],
    // },
    {
      year: "2016—2020",
      role: "BSc Computer Science · First Class",
      org: "University of Engineering and Technology",
      where: "Pakistan",
      notes: [],
    },
  ],

  workedWith: [
    "Systems Limited",
    "Meezan Bank",
    "MCB Bank",
    "University of Hertfordshire",
    "UET Pakistan",
  ],

  testimonials: [
    {
     quote: "We worked closely on the Meezan Bank project, with me on the QA side. He was genuinely responsive to the issues I raised, quick to reproduce, fix, and turn things around. Which made testing cycles a lot smoother.",
     author: "Aisha Shafi",
     role: "Senior SQA Engineer, CAK",
     placeholder: false,
    },
    {
      
      quote: "We worked together on the Meezan Bank project, and he was the kind of engineer you want on a delivery team,solid technical decisions, clean code, and someone who'd dig into a hard problem instead of working around it.",
      author: "Syed Kamran",
      role: "Senior Software Engineer, Contour",
      placeholder: false,
    },
    {
        quote: "I worked alongside him on the MCB Bank project. He's a strong problem-solver who communicates clearly and is genuinely reliable when deadlines get tight, easy to collaborate with and someone the rest of the team could lean on.",
        author: "Ubaid Ullah",
        role: "Senior Software Engineer, Tkxel",
    },
  ],

  metrics: [
    { k: "5+ yrs", v: "Commercial React in regulated fintech" },
    { k: "100k+", v: "Users on shipped products" },
    { k: "Distinction", v: "MSc Data Science, Hertfordshire" },
    { k: "First Class", v: "BSc Computer Science" },
  ],
} as const;
