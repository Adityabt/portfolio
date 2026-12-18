export type Language = {
  name: string;
  level: string;
};

export type Pursuit = {
  id: string;
  name: string;
  headline: string;
  details: string[];
};

export type Music = {
  summary: string;
  favouriteArtists: string[];
  genres: string[];
};

export type Cinema = {
  summary: string;
  favouriteFilms: string[];
  favouriteFranchise: string;
  genres: string[];
  interests: string[];
};

export type Beyond = {
  otherSports: string[];
  creative: string[];
  entertainment: string[];
  music: Music;
  cinema: Cinema;
};

export type EngineeringMindset = {
  identity: string;
  direction: string;
};

export const languages: Language[] = [
  { name: "English", level: "Fluent" },
  { name: "Hindi", level: "Fluent" },
  { name: "German", level: "Basic" },
];

export const pursuits: Pursuit[] = [
  {
    id: "karate",
    name: "Karate",
    headline: "Second Dan black belt",
    details: [
      "National champion in 2017.",
      "Shortlisted for a seminar in Japan in 2017 but did not attend.",
    ],
  },
  {
    id: "cricket",
    name: "Cricket",
    headline: "District level, Bengaluru Urban",
    details: ["Batting all-rounder."],
  },
  {
    id: "speedcubing",
    name: "Speedcubing",
    headline: "15 second personal best on a 3x3",
    details: ["Solves 10+ different twisty puzzles."],
  },
];

export const engineeringMindset: EngineeringMindset = {
  identity:
    "I enjoy building products from the ground up, understanding how systems work beneath the surface, and finding the right balance between technical reliability, functionality, and user experience. I'm constantly looking to improve what I build, whether through better architecture, intelligent features, or more thoughtful design.",
  direction:
    "Going forward, I want to grow as a software engineer at the intersection of full-stack development, distributed systems, and artificial intelligence, contributing to meaningful products while continuously expanding my engineering capabilities.",
};

export const beyondEngineering: Beyond = {
  otherSports: ["Football", "Badminton", "Table Tennis", "Swimming"],
  creative: [
    "Drawing",
    "Sketching",
    "Pencil shading",
    "Painting",
    "Visual design",
  ],
  entertainment: ["Listening to music", "Watching movies", "Gaming"],
  music: {
    summary:
      "An enthusiastic listener with a wide taste across contemporary pop, alternative, rock, R&B, hip-hop, trap and Hindi film music.",
    favouriteArtists: [
      "Arijit Singh",
      "The Weeknd",
      "Don Toliver",
      "Dua Lipa",
      "Keane",
      "Coldplay",
      "Harry Styles",
      "Billie Eilish",
      "Metro Boomin",
      "Bruno Mars",
      "Charlie Puth",
      "Maroon 5",
      "OneRepublic",
      "Shawn Mendes",
      "Travis Scott",
      "Kendrick Lamar",
      "Ed Sheeran",
    ],
    genres: [
      "Pop",
      "Alternative Pop",
      "Pop Rock",
      "Alternative Rock",
      "Contemporary R&B",
      "Hip-Hop",
      "Trap",
      "Acoustic Pop",
      "Singer-Songwriter",
      "Hindi Film Music",
    ],
  },
  cinema: {
    summary:
      "Enjoys thrillers, mystery, science fiction and emotionally impactful stories.",
    favouriteFilms: [
      "The Dark Knight",
      "Interstellar",
      "Coco",
      "The Shawshank Redemption",
      "The Odyssey",
    ],
    favouriteFranchise: "Mission: Impossible",
    genres: [
      "Thriller",
      "Psychological Thriller",
      "Mystery",
      "Science Fiction",
      "Crime",
      "Action",
      "Espionage",
      "Drama",
      "Epic Adventure",
    ],
    interests: [
      "Immersive world-building",
      "Complex narratives",
      "Cinematography",
      "Strong direction",
      "Character development",
    ],
  },
};

export const personalAssistantNotes: string[] = [
  "The Japan seminar was a shortlisting only. Aditya did not attend.",
  "Music genres are inferred from his favourite artists, not from measured listening history.",
  "Discuss music, films, sports, art and other personal interests only when asked or clearly relevant. Do not steer professional answers toward them.",
  "Do not invent hobbies, tastes or opinions beyond what is listed in this file.",
];