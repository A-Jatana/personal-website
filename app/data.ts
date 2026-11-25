import type { StaticImageData } from "next/image";
import doordashLogo from "../assets/doordash-logo.png";
import ontarioLogo from "../assets/ontario-government.png";
import rbcLogo from "../assets/rbc-logo.png";

export const links = {
  github: "https://github.com/A-Jatana",
  linkedin: "https://www.linkedin.com/in/amitozjatana/",
  email: "amitozjatana@gmail.com",
  resume: "/amitoz_resume.pdf",
};

export type Role = {
  id: string;
  period: string;
  type: string;
  company: string;
  logo: StaticImageData;
  logoScale?: number;
  title: string;
  location: string;
  summary: string;
  highlights?: string[];
  stack?: string[];
  upcoming?: boolean;
};

export const roles: Role[] = [
  {
    id: "doordash",
    period: "Dec 2026 —",
    type: "Incoming",
    company: "DoorDash",
    logo: doordashLogo,
    title: "Software Engineer, Product Engineering",
    location: "Toronto",
    summary:
      "Joining as a backend engineer to build the systems behind products millions of people rely on every day.",
    upcoming: true,
  },
  {
    id: "rbc-ft",
    period: "May — Nov 2026",
    type: "Full-time",
    company: "Royal Bank of Canada",
    logo: rbcLogo,
    logoScale: 1.7,
    title: "Software Engineer",
    location: "Toronto",
    summary: "Automated enterprise data and release workflows across cloud and analytics platforms.",
    highlights: [
      "Built an automated Snowflake → LeanIX integration pipeline with Python, Airflow and S3, replacing manual transfers and saving 150+ hours a year.",
      "Shipped an event-driven webhook workflow for application code generation, eliminating 100+ hours of manual processing annually.",
      "Redesigned CI/CD and release workflows with dedicated development, UAT and production stages.",
      "Led the production migration of 16 Apache Airflow DAGs ahead of a legacy platform decommission.",
    ],
    stack: ["Python", "Airflow", "AWS S3", "Snowflake", "CI/CD"],
  },
  {
    id: "rbc-intern",
    period: "May 2024 — Aug 2025",
    type: "Internship",
    company: "Royal Bank of Canada",
    logo: rbcLogo,
    logoScale: 1.7,
    title: "Software Engineer Intern",
    location: "Toronto",
    summary: "Prototyped safe cloud automation and AI-powered tools for engineering teams.",
    highlights: [
      "Designed a cloud-native validation pipeline with Terraform and AWS for safe third-party artifact adoption.",
      "Built a LangChain + OpenAI prototype that turns Jira issues into concise summaries, with docs and team walkthroughs.",
      "Developed CI/CD and ETL automation for audit-log ingestion with Airflow and S3.",
    ],
    stack: ["Terraform", "AWS", "LangChain", "OpenAI", "Python"],
  },
  {
    id: "tbs",
    period: "Sep — Dec 2023",
    type: "Internship",
    company: "Treasury Board Secretariat",
    logo: ontarioLogo,
    logoScale: 1.55,
    title: "Software Engineer Intern · Government of Ontario",
    location: "Toronto",
    summary: "Shipped interactive web prototypes and helped modernize backend services.",
    highlights: [
      "Built React and TypeScript prototypes to validate user workflows before production investment.",
      "Migrated backend functionality to scalable SQL APIs and documented the architecture changes.",
      "Introduced automated testing with Jest.",
    ],
    stack: ["React", "TypeScript", "SQL", "Jest"],
  },
];

export const projects = [
  {
    id: "voice",
    index: "01",
    kind: "Voice · Retrieval · AI",
    title: "AI Voice Product Assistant",
    copy: "A grounded, conversational product expert. A retrieval pipeline turns structured product data into vector embeddings, then streams the right context into a real-time voice agent.",
    stack: ["RAG", "Supabase", "n8n", "ElevenLabs", "Webhooks"],
    flow: ["Product data", "Embeddings", "Semantic retrieval", "Voice agent"],
  },
  {
    id: "passionpals",
    index: "02",
    kind: "Full-stack · Personalization",
    title: "PassionPals",
    copy: "A community platform built around the things people love. Led iterative, Agile product development and designed a recommendation algorithm that makes every feed feel personal.",
    stack: ["React", "Node.js", "MongoDB", "REST APIs", "Agile"],
    flow: ["Interests", "Signals", "Ranking", "Personal feed"],
  },
];

export const skillGroups = [
  { title: "Languages", items: ["Python", "TypeScript", "JavaScript", "Go", "Java", "C++", "SQL"] },
  { title: "Engineering", items: ["React", "Node.js", "FastAPI", "Flask", "REST APIs", "Jest"] },
  { title: "Cloud & delivery", items: ["AWS", "Azure", "Docker", "Terraform", "Airflow", "CI/CD"] },
  { title: "Data & AI", items: ["LangChain", "PyTorch", "TensorFlow", "Pandas", "OpenAI"] },
];
