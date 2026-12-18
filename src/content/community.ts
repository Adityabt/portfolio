export type Role = {
  title: string;
  period?: string;
};

export type Organization = {
  id: string;
  name: string;
  abbreviation?: string;
  context: string;
  period?: string;
  roles: Role[];
  summary?: string;
};

export type EventInvolvement = "participant" | "organizer";

export type CommunityEvent = {
  name: string;
  dates: string;
  involvement: EventInvolvement;
  roles: string[];
  organizer?: string;
  placement?: string;
  projectId?: string;
  scale?: string;
};

export type Volunteering = {
  organization: string;
  hours: number;
  summary: string;
};

export const organizations: Organization[] = [
  {
    id: "sqac",
    name: "SQAC",
    context: "SRMIST, Kattankulathur",
    period: "April 2025 – June 2026",
    roles: [
      { title: "Technical Member" },
      { title: "Web Developer Associate Lead" },
      { title: "Web Developer Lead" },
      { title: "Technical Lead" },
      { title: "Media Domain Member", period: "July 2025 – June 2026" },
    ],
    summary:
      "Progressed from Technical Member to Technical Lead during the affiliation, working on the club's web presence and technical events.",
  },
  {
    id: "iei",
    name: "The Institution of Engineers (India)",
    abbreviation: "IEI",
    context: "SRMIST, Kattankulathur",
    period: "From July 2024",
    roles: [{ title: "Member", period: "From July 2024" }],
  },
  {
    id: "psbb-council",
    name: "PSBB Learning Leadership Academy",
    context: "School, Bengaluru",
    period: "2022 – 2023",
    roles: [{ title: "Head of Council" }],
  },
];

export const events: CommunityEvent[] = [
  {
    name: "House of the Coders",
    dates: "24–25 October 2024",
    involvement: "participant",
    roles: ["Participant", "Developer"],
    placement: "Top 10 team",
    projectId: "farmer-aid",
  },
  {
    name: "Hack the Cosmos",
    dates: "21–22 April 2025",
    involvement: "participant",
    roles: ["Participant", "Developer"],
    placement: "Top 10 team",
    projectId: "rhythmix",
  },
  {
    name: "MINEVERSE",
    dates: "September 2025",
    involvement: "organizer",
    roles: ["Technical Lead", "Emcee", "Organizing Team Member"],
    organizer: "SQAC",
    scale: "120 participants in teams of three",
  },
  {
    name: "Hack & Hit – Second Edition",
    dates: "13–14 February 2026",
    involvement: "organizer",
    roles: ["Technical Lead", "Organizing Team Member"],
    organizer: "SQAC",
    scale: "120 participants in teams of three",
  },
];

export const volunteering: Volunteering[] = [
  {
    organization: "VARA Foundation",
    hours: 30,
    summary: "Completed 30 hours of volunteering with VARA Foundation.",
  },
];

export const communityAssistantNotes: string[] = [
  "SQAC role promotion dates are not confirmed. Only the overall affiliation (April 2025 to June 2026) and the Media Domain Member period are dated.",
  "House of the Coders and Hack the Cosmos were competitive hackathons Aditya took part in as a developer. MINEVERSE and Hack & Hit were events he helped organize through SQAC. Never mix these up.",
  "The Top 10 placements are team placements, not individual rankings.",
  "MINEVERSE and Hack & Hit each had 120 participants in teams of three. The 120 is a count of participants, not teams.",
];