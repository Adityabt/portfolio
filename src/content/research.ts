export type PublicationVenue = {
  name: string;
  status: "accepted" | "presented";
};

export type Research = {
  id: string;
  title: string;
  projectId?: string;
  venues: PublicationVenue[];
  summary: string;
};

export const research: Research[] = [
  {
    id: "bovision-paper",
    title:
      "Image Based Cattle Breed Identification using Attention Guided Part Networks and Multi-View Feature Fusion",
    projectId: "bovision",
    venues: [
      { name: "IEEE CHANDICON 2026", status: "accepted" },
      { name: "IEEE 3rd ICITEICS 2026", status: "presented" },
    ],
    summary:
      "Research paper based on the BOVISION project, on identifying cattle breeds from images using attention-guided part networks and multi-view feature fusion.",
  },
];

export const researchAssistantNotes: string[] = [
  "The paper was accepted at IEEE CHANDICON 2026 and presented at IEEE 3rd ICITEICS 2026.",
  "Do not claim the paper is published, indexed or available on IEEE Xplore. That is not confirmed.",
];