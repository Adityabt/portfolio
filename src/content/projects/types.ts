import type { Link, Metric } from "../shared";

export type ProjectKind = "personal" | "academic" | "community" | "internship" | "hackathon";

export type ProjectStatus = "completed" | "in-progress" | "rebuilding" | "historical";

export type DeploymentStatus =
  | "live"
  | "reported-live"
  | "previously-live"
  | "local"
  | "unconfirmed"
  | "planned";

export type AcademicLevel = "Minor Project" | "Major Project";

export type Project = {
  id: string;
  name: string;
  tagline: string;
  kind: ProjectKind;
  status: ProjectStatus;
  deployment: DeploymentStatus;
  featured: boolean;
  period?: string;
  role?: string;
  academicLevel?: AcademicLevel;
  teamSize?: number;
  collaborators?: string[];
  supervisor?: string;
  achievement?: string;
  summary: string;
  problem?: string;
  solution?: string;
  outcome?: string;
  contribution?: string;
  tags: string[];
  stack: string[];
  features: string[];
  planned?: string[];
  decisions?: string[];
  metrics?: Metric[];
  limitations?: string[];
  assistantNotes?: string[];
  links: Link[];
};