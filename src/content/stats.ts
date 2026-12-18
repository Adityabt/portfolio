import { certifications } from "./credentials";
import { events, volunteering } from "./community";
import { experience } from "./experience";
import { projects } from "./projects";

export type Stat = {
  id: string;
  label: string;
  value: number;
  suffix?: string;
};

const completedProjects = projects.filter(
  (project) => project.status === "completed" && project.kind !== "internship",
);

const completedCertifications = certifications.filter(
  (certification) => certification.status === "completed",
);

const topPlacements = events.filter((event) => event.placement !== undefined);

const organizedEvents = events.filter((event) => event.involvement === "organizer");

const volunteeringHours = volunteering.reduce((total, item) => total + item.hours, 0);

export const stats = {
  totalProjects: projects.length,
  completedProjects: completedProjects.length,
  featuredProjects: projects.filter((project) => project.featured).length,
  internships: experience.length,
  certifications: completedCertifications.length,
  topPlacements: topPlacements.length,
  organizedEvents: organizedEvents.length,
  volunteeringHours,
};

export const homepageStats: Stat[] = [
  { id: "internships", label: "Internships", value: stats.internships },
  { id: "projects", label: "Projects completed", value: stats.completedProjects },
  { id: "certifications", label: "Certifications", value: stats.certifications },
  { id: "placements", label: "Top 10 hackathon finishes", value: stats.topPlacements },
];