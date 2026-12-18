export type CredentialStatus = "completed" | "in-preparation";

export type Credential = {
  name: string;
  issuer: string;
  date?: string;
  status: CredentialStatus;
  href?: string;
};

export type JobSimulation = {
  name: string;
  organization: string;
  platform: string;
  date: string;
  description: string;
  skills: string[];
  highlights: string[];
  certificateUrl?: string;
};

export type Training = {
  name: string;
  organization: string;
  period: string;
  type: string;
};

export const certifications: Credential[] = [
  {
    name: "Claude Code 101",
    issuer: "Anthropic",
    date: "June 2026",
    status: "completed",
    href: "https://verify.skilljar.com/c/e5cp35engeyy",
  },
  {
    name: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    date: "May 2026",
    status: "completed",
    href: "https://drive.google.com/file/d/1qg6tBSNR57x9OSDRdD_u5EnOZ67X_oFO/view?usp=drive_link",
  },
  {
    name: "Academy Accreditation – Generative AI Fundamentals",
    issuer: "Databricks",
    date: "February 2026",
    status: "completed",
    href: "https://credentials.databricks.com/cb9f4748-2b1a-4b3e-98ff-cae4db90d104",
  },
  {
    name: "AI Tools & ChatGPT Workshop",
    issuer: "Be10x",
    date: "January 2026",
    status: "completed",
  },
  {
    name: "Microcontroller Embedded C Programming: Absolute Beginners",
    issuer: "Udemy",
    date: "November 2025",
    status: "completed",
    href: "https://www.udemy.com/certificate/UC-92fdb3a0-c4c9-4446-b41e-fa7590f7072e/",
  },
  {
    name: "DBMS Course – Master the Fundamentals and Advanced Concepts",
    issuer: "Scaler",
    date: "October 2025",
    status: "completed",
    href: "https://moonshot.scaler.com/s/li/S059ByZIiY",
  },
  {
    name: "Fundamentals of Docker & Kubernetes",
    issuer: "Scaler",
    date: "June 2025",
    status: "completed",
  },
  {
    name: "Verilog HDL Fundamentals for Digital Design and Verification",
    issuer: "Udemy",
    date: "November 2024",
    status: "completed",
    href: "https://www.udemy.com/certificate/UC-74a411f8-1603-4ba1-84c2-6d6d6c5c6190/",
  },
  {
    name: "UML Unified Modeling Language",
    issuer: "MindLuster",
    date: "November 2024",
    status: "completed",
    href: "https://www.mindluster.com/student/certificate/8fa52521",
  },
  {
    name: "Digital Logic Design: A Complete Guide",
    issuer: "Udemy",
    date: "September 2024",
    status: "completed",
    href: "https://www.udemy.com/certificate/UC-0bf29880-6e25-42c3-91b5-dafbdf3e6e60/",
  },
  {
    name: "C Programming For Beginners – Master the C Language",
    issuer: "Udemy",
    date: "July 2024",
    status: "completed",
    href: "https://www.udemy.com/certificate/UC-9daba4a0-3f9b-487a-aa00-11876168f559/",
  },
  {
    name: "Learn Python Programming Masterclass",
    issuer: "Udemy",
    date: "May 2024",
    status: "completed",
    href: "https://www.udemy.com/certificate/UC-0c3a1d52-138f-4a58-89b0-4c38d5935a33/",
  },
  {
    name: "C++ Course: Learn the Essentials",
    issuer: "Scaler",
    date: "March 2024",
    status: "completed",
    href: "https://moonshot.scaler.com/s/li/C6vQc8OzRt",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    status: "in-preparation",
  },
];

export const jobSimulations: JobSimulation[] = [
  {
    name: "Software Engineering Job Simulation",
    organization: "Wells Fargo",
    platform: "Forage",
    date: "July 2026",
    description:
      "Designed and implemented the data model for a simulated financial advisory platform using Java and Spring Boot.",
    skills: [
      "Java",
      "Spring Boot",
      "Jakarta Persistence",
      "JPA",
      "Maven",
      "Entity Relationship Diagrams",
      "Relational Database Design",
      "Data Modeling",
      "Object-Oriented Programming",
      "Git",
      "GitHub",
    ],
    highlights: [
      "Designed an Entity Relationship Diagram from business requirements.",
      "Modeled Advisor, Client, Portfolio and Security entities.",
      "Defined one-to-many, many-to-one and one-to-one relationships.",
      "Implemented JPA entity classes and applied object-oriented design principles.",
      "Built and validated the application with Maven and Spring Boot.",
    ],
    certificateUrl:
      "https://www.theforage.com/completion-certificates/nkmk7gJitYs4TBvoA/9Wvq4L2WCFQDyyPp3_nkmk7gJitYs4TBvoA_6973ca5cb1ee4126d09d20df_1782907790517_completion_certificate.pdf",
  },
  {
    name: "Technology Job Simulation",
    organization: "Deloitte Australia",
    platform: "Forage",
    date: "May 2026",
    description:
      "Completed simulated technology consulting and software development tasks involving Python-based data handling, telemetry analysis, visualization and technical problem solving.",
    skills: [
      "Python",
      "Data Processing",
      "Data Analysis",
      "Data Visualization",
      "Technical Documentation",
      "Problem Solving",
    ],
    highlights: [
      "Reconciled multiple data formats using Python.",
      "Analyzed and visualized telemetry data.",
      "Developed structured solutions to simulated business requirements.",
      "Practiced technical documentation and consulting workflows.",
    ],
    certificateUrl:
      "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/udmxiyHeqYQLkTPvf_9PBTqmSxAf6zZTseP_6973ca5cb1ee4126d09d20df_1779802525560_completion_certificate.pdf",
  },
];

export const training: Training[] = [
  {
    name: "Virtual Internship Program",
    organization: "Axcentra",
    period: "February 2026",
    type: "Virtual training",
  },
];

export const learningExposure: string[] = [
  "Spring Boot 3 Essential Training",
  "Communicating as a Leader",
  "JavaScript Hashmaps",
  "Redis Essential Training",
  "Data Cleaning and Manipulating with Python in Excel",
  "AutoCAD 2026 Essential Training",
];

export const credentialsAssistantNotes: string[] = [
  "AWS Certified Cloud Practitioner is in preparation, not earned. Never describe it as a certification Aditya holds.",
  "The Forage job simulations and the Axcentra virtual training are not employment and not additional internships.",
  "The learning exposure list is LinkedIn Learning activity, not certifications or confirmed course completions.",
];