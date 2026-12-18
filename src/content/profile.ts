import type { Link } from "./shared";

export type SchoolRecord = {
  level: string;
  board: string;
  period: string;
  percentage: number;
};

export type SemesterResult = {
  semester: number;
  sgpa: number;
};

export type Academics = {
  university: string;
  campus: string;
  degree: string;
  specialization: string;
  start: string;
  expectedEnd: string;
  status: string;
  cgpa: number;
  cgpaScale: number;
  cgpaThroughSemester: number;
  semesterResults: SemesterResult[];
  awaitedSemester?: number;
  relevantCoursework: string[];
  school: {
    name: string;
    city: string;
    records: SchoolRecord[];
  };
};

export type Profile = {
  name: string;
  nickname: string;
  designations: string[];
  headline: string;
  summary: string[];
  email: string;
  homeLocation: string;
  collegeLocation: string;
  links: Link[];
};

export const profile: Profile = {
  name: "Aditya Thakur",
  nickname: "Adi",
  designations: ["Software Engineer", "Full Stack Engineer", "AI Engineer"],
  headline:
    "Final-year Electronics and Computer Engineering student building full-stack products, distributed backends and applied AI.",
  summary: [
    "I'm a final-year Electronics and Computer Engineering student at SRM Institute of Science and Technology, with hands-on industry experience through two software development internships. I build full-stack applications, distributed backend systems, and AI-powered products, combining strong engineering fundamentals with thoughtful product design.",
    "My interests lie at the intersection of software engineering, artificial intelligence, scalable software architecture, and product development. I enjoy transforming ideas into reliable, intelligent, and user-focused digital experiences while continuously expanding my technical capabilities.",
    "I am currently seeking early-career software engineering, full-stack engineering, and AI engineering opportunities.",
  ],
  email: "adityabt24@gmail.com",
  homeLocation: "Bengaluru, Karnataka, India",
  collegeLocation: "SRMIST, Kattankulathur, near Chennai, Tamil Nadu, India",
  links: [
    { label: "GitHub", href: "https://github.com/Adityabt" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/adityabt/" },
  ],
};

export const academics: Academics = {
  university: "SRM Institute of Science and Technology",
  campus: "Kattankulathur",
  degree: "Bachelor of Technology",
  specialization: "Electronics and Computer Engineering",
  start: "August 2023",
  expectedEnd: "May 2027",
  status: "Final-year undergraduate student",
  cgpa: 8.82,
  cgpaScale: 10,
  cgpaThroughSemester: 6,
  semesterResults: [
    { semester: 1, sgpa: 9.0 },
    { semester: 2, sgpa: 9.192 },
    { semester: 3, sgpa: 8.286 },
    { semester: 4, sgpa: 8.762 },
    { semester: 5, sgpa: 8.619 },
    { semester: 6, sgpa: 9.0 },
  ],
  awaitedSemester: 7,
  relevantCoursework: [
    "Data Structures and Algorithms",
    "Object Oriented Design and Programming",
    "Database Management Systems",
    "Artificial Intelligence",
    "Machine Learning Algorithms",
    "Deep Learning",
    "Data Science",
    "Data Mining and Analytics",
    "Data Analysis and Visualization",
    "Principles of Cloud Computing",
    "Programming with Python",
    "Computer Organization and Architecture",
    "Embedded Microcontrollers",
    "Embedded Hardware and Operating Systems",
    "Hardware Interfacing and Networking",
    "FPGA Based Embedded Systems",
    "Digital Logic Design",
    "Discrete Mathematics",
    "Introduction to Virtual Computing",
  ],
  school: {
    name: "PSBB Learning Leadership Academy",
    city: "Bengaluru",
    records: [
      { level: "Class XII", board: "CBSE", period: "June 2022 – March 2023", percentage: 75.4 },
      { level: "Class X", board: "CBSE", period: "June 2020 – May 2021", percentage: 93.8 },
    ],
  },
};