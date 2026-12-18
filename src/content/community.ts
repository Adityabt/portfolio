export type Role = {
  title: string;
  period?: string;
};

export type Organization = {
  id: string;
  name: string;
  context: string;
  period?: string;
  roles: Role[];
  summary?: string;
};

export type CommunityEvent = {
  name: string;
  dates: string;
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
    name: "IEI",
    context: "Professional body",
    roles: [{ title: "Member" }],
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
  },
  {
    name: "Hack the Cosmos",
    dates: "21–22 April 2025",
  },
  {
    name: "MINEVERSE",
    dates: "September 2025",
    scale: "Around 120 teams",
  },
  {
    name: "Hack & Hit",
    dates: "13–14 February 2026",
    scale: "30+ teams",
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
  "Do not state Aditya's exact responsibilities at the listed events unless a project or experience entry says so.",
  "MINEVERSE team count is approximate.",
];