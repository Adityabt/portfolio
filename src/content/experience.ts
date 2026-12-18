import type { Metric } from "./shared";

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  stack: string[];
  highlights: string[];
  metrics: Metric[];
  projectIds?: string[];
};

export const experience: Experience[] = [
  {
    id: "xyzon",
    company: "Xyzon Innovations Pvt. Ltd.",
    role: "MERN Stack Developer Intern",
    period: "March 2026 – May 2026",
    location: "Chennai, India",
    summary:
      "Contributed to full-stack product development with a primary focus on a Learning Management System, frontend architecture, REST API integration and user experience improvements.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript", "REST APIs", "JWT", "Git"],
    highlights: [
      "Developed and deployed 30+ full-stack features using the MERN stack.",
      "Built responsive UI components and reusable frontend modules.",
      "Contributed to Learning Management System authentication workflows, dashboards and course management interfaces.",
      "Integrated frontend functionality with RESTful backend services and database-backed features.",
      "Implemented JWT-based authentication.",
      "Improved performance, responsiveness and maintainability through lazy loading, code splitting and component-level optimization.",
      "Contributed to website redesign work focused on responsiveness, visual consistency and interaction quality.",
    ],
    metrics: [{ label: "Full-stack features delivered", value: "30+" }],
  },
  {
    id: "bellwether",
    company: "Bellwether Business Solutions Pvt. Ltd.",
    role: "Web Developer Intern",
    period: "December 2025 – January 2026",
    location: "Bengaluru, India",
    summary:
      "Contributed to professional React application development, focused on TypeScript migration, decentralized digital identity workflows, authentication and AI API integrations.",
    stack: ["React.js", "JavaScript", "TypeScript", "JWT", "REST APIs", "Web3", "Git"],
    highlights: [
      "Migrated more than 20 React components from JavaScript to TypeScript.",
      "Introduced stronger type definitions while preserving existing functionality.",
      "Built separate authentication and onboarding workflows for individual users and organizations.",
      "Contributed to profile management, identity verification and role-based access.",
      "Supported identity verification workflows involving government-issued credentials.",
      "Contributed to AI-driven functionality through API integrations.",
    ],
    metrics: [
      { label: "React components migrated", value: "20+" },
      { label: "User roles supported", value: "2" },
    ],
    projectIds: ["decentralized-identity"],
  },
];