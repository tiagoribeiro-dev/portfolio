// All site copy lives here. Edit this file to update the portfolio.

export type Link = { label: string; href: string };

export type Role = {
  title: string;
  company: string;
  location?: string;
  dates: string;
  note?: string;
  summary: string;
};

export type FeaturedProject = {
  name: string;
  problem: string;
  bullets: string[];
  stack: string[];
  links: Link[];
  status?: string;
};

export type OtherProject = {
  name: string;
  description: string;
  stack?: string[];
  href?: string;
  note?: string;
};

export const site = {
  name: "Tiago Ribeiro",
  title: "Tiago Ribeiro — Software Engineer",
  description:
    "Software engineer from Porto, Portugal, focused on backend and cloud development, with applied AI as a growing specialisation.",
  tagline: "Software Engineer · Backend & Cloud · Applied AI — based in Porto, Portugal",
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

export const about =
  "Software engineer from Porto, currently pursuing an MSc in Computer Engineering with a specialisation in Applied AI at ISLA Gaia. I build full-stack web applications end to end, from the database and APIs to authentication and deployment. My focus is backend and cloud development, with applied AI as a growing specialisation.";

export const experience: Role[] = [
  {
    title: "Software Developer & Customer Service",
    company: "The Park VR",
    location: "Matosinhos",
    dates: "Nov 2025 – Present",
    note: "Part-time",
    summary:
      "Built the internal staff operations platform used by 200+ staff members and admins.",
  },
  {
    title: "Web Developer Intern",
    company: "Critérios 360",
    dates: "2024",
    note: "600-hour curricular internship",
    summary:
      "Built client websites with React and Next.js for a construction company, a pool construction company and a pool products shop.",
  },
  {
    title: "Web Developer Intern",
    company: "INEM (National Institute of Medical Emergency)",
    dates: "2022",
    note: "295-hour curricular internship, final grade 20/20",
    summary: "Built a web application to manage INEM's vehicle fleet.",
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    name: "The Park Operations Platform",
    problem:
      "Staff operations platform for The Park VR covering shift scheduling, time tracking, Excel timesheets and QR customer check-in.",
    bullets: [
      "Used by 200+ staff members and admins.",
      "16 pages, 31 API routes, ~14k lines of code.",
      "Role-based access with NextAuth, bilingual PT/EN, deployed on Vercel.",
    ],
    stack: ["Next.js", "TypeScript", "MongoDB", "NextAuth", "Vercel"],
    links: [
      {
        label: "Repository",
        href: "https://github.com/tiagoribeiro-dev/thepark-operations-platform",
      },
    ],
  },
  {
    name: "Needer",
    problem:
      "Reverse marketplace where clients post what they need and professionals respond.",
    bullets: [
      "Commission-free, with an optional paid Pro badge.",
      "Solo-founded, in development since Sep 2026.",
    ],
    stack: [],
    links: [],
    status: "In development",
  },
];

export const otherProjects: OtherProject[] = [
  {
    name: "MyBody",
    description:
      "Personal health dashboard integrating Fitbit, a smart scale (Python microservice) and weather data, with a 31-rule engine that sends daily recommendations via Telegram.",
    stack: ["Next.js", "Prisma", "Python"],
    note: "Private repository",
  },
  {
    name: "GetOut",
    description:
      "App for groups to create outings and confirm who is going. My BSc final project (2026).",
    href: "https://github.com/GetOutAPProject/GetOut-APP",
  },
  {
    name: "Autoluzes",
    description:
      "Community road-safety app: report broken car lights by licence plate, with AI photo analysis (Gemini) and email alerts.",
    stack: ["Next.js", "MongoDB"],
    href: "https://github.com/tiagoribeiro-dev/Autoluzes",
  },
  {
    name: "Loop",
    description: "Finance and habit tracker.",
    stack: ["TypeScript"],
    href: "https://github.com/tiagoribeiro-dev/Loop",
  },
];

export const contact = {
  line: "Open to internships and backend/cloud roles.",
};
