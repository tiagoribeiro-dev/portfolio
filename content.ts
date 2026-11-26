// All site copy lives here. Edit this file to update the portfolio.

export type Link = { label: string; href: string };

export type Role = {
  company: string;
  title: string;
  dates: string;
  summary: string;
};

export type FeaturedProject = {
  name: string;
  summary: string;
  facts: string[];
  stack: string[];
  href?: string;
  status?: string;
};

export type OtherProject = {
  name: string;
  summary: string;
  href?: string;
};

export const site = {
  name: "Tiago Ribeiro",
  title: "Tiago Ribeiro — Software Engineer",
  description:
    "Software engineer from Porto, Portugal, focused on backend and cloud development, with applied AI as a growing specialisation.",
  role: "Software engineer: backend, cloud and applied AI.",
  location: "Porto, Portugal",
  email: "tiago.dos.santos.ribeiro@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/tiagoribeiro-dev" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/tiago-dos-santos-ribeiro-4b8572200/",
    },
    { label: "CV", href: "/Tiago_Ribeiro_CV.pdf" },
  ] satisfies Link[],
};

export const about = [
  "I build full-stack web applications end to end: database, APIs, authentication and deployment. My focus is backend and cloud.",
  "Currently doing an MSc in Computer Engineering, specialising in Applied AI, at ISLA Gaia.",
];

export const experience: Role[] = [
  {
    company: "The Park VR",
    title: "Software Developer & Customer Service, part-time",
    dates: "2025 – now",
    summary: "Built the staff operations platform used by 200+ staff and admins.",
  },
  {
    company: "Critérios 360",
    title: "Web Developer Intern, 600 h",
    dates: "2024",
    summary: "Built client websites with React and Next.js.",
  },
  {
    company: "INEM",
    title: "Web Developer Intern, 295 h, graded 20/20",
    dates: "2022",
    summary: "Built a web app to manage the national medical emergency vehicle fleet.",
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    name: "The Park Operations Platform",
    summary:
      "Shift scheduling, time tracking, Excel timesheets and QR customer check-in for a VR park.",
    facts: ["200+ users", "31 API routes", "~14k lines", "PT / EN"],
    stack: ["Next.js", "TypeScript", "MongoDB", "NextAuth", "Vercel"],
    href: "https://github.com/tiagoribeiro-dev/thepark-operations-platform",
  },
  {
    name: "Needer",
    summary:
      "A reverse marketplace: clients post what they need, professionals respond. No commission, optional Pro badge.",
    facts: ["Solo founder", "Since Sep 2026"],
    stack: [],
    status: "In development",
  },
];

export const otherProjects: OtherProject[] = [
  {
    name: "MyBody",
    summary:
      "Health dashboard joining Fitbit, a smart scale and weather data, with daily tips via Telegram.",
  },
  {
    name: "GetOut",
    summary: "Plan group outings and see who's going. BSc final project.",
    href: "https://github.com/GetOutAPProject/GetOut-APP",
  },
  {
    name: "Autoluzes",
    summary: "Report broken car lights by licence plate, with AI photo checks.",
    href: "https://github.com/tiagoribeiro-dev/Autoluzes",
  },
  {
    name: "Loop",
    summary: "Finance and habit tracker.",
    href: "https://github.com/tiagoribeiro-dev/Loop",
  },
];

// Quick builds and experiments, shown as a short list under the projects.
export const smallerBuilds: string[] = [
  "Two calorie trackers",
  "A bot for a sports betting group",
  "A trading bot",
];

export const contact ="Open to internships and backend/cloud roles.";
