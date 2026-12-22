// All portfolio content lives here so it is easy to update in one place.
import {
  Bot,
  BrainCircuit,
  Code2,
  Compass,
  FolderCog,
  HeartPulse,
  Globe,
  Music,
  PhoneCall,
  Recycle,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import resume from "@/assets/resume.pdf.asset.json";

export const site = {
  name: "KASIM CHAITHANYA",
  tagline: "Building Intelligent Solutions Through AI & Technology.",
  heroText:
    "Exploring Artificial Intelligence, Generative AI, software development and automation. Turning ideas into practical projects through continuous learning and experimentation.",
  availability: "Available for internships, projects, and job roles.",
  intro:
    "I'm a technology enthusiast and developer interested in Artificial Intelligence, Generative AI, software development and automation. I enjoy transforming ideas into practical projects and exploring technologies that solve real-world problems. I continuously learn, experiment and build projects to improve my technical skills.",
  degree: "B.Tech – Computer Science and Engineering",
  college: "Dhanekula Institute of Engineering & Technology",
  location: "Vijayawada, Andhra Pradesh, India",
  email: "kasimchaithanya14@gmail.com",
  linkedin: "https://www.linkedin.com/in/kasim-chaithanya-876b76335/",
  github: "https://github.com/kasimchaithanya14",
  githubRepositories: "https://github.com/kasimchaithanya14?tab=repositories",
  phone: "7729955197",
  // Replace the resume file by uploading a new one; null hides the download.
  resumeUrl: resume.url as string | null,
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const aboutParagraphs = [
  "I'm a Computer Science and Engineering student who likes to learn by building. Most of what I know about technology has come from picking an idea, working out how it could function, and then making a version of it that actually runs.",
  "My main interest is Artificial Intelligence, especially Generative AI and the ways large language models can be put to practical use. I've been exploring Python and web technologies alongside AI agents and workflow automation, and I enjoy connecting these pieces into something that solves a real problem.",
  "I'm still early in my journey, and I treat every project as a chance to understand a little more. I'm looking to keep growing, collaborate with people who enjoy building, and contribute to work that matters.",
];

export const aboutHighlights = [
  "Computer Science and Engineering student",
  "Interested in AI and Generative AI",
  "Exploring Python and web technologies",
  "Curious about AI agents and workflow automation",
  "Hands-on project development",
  "Continuous learning and professional growth",
];

export type SkillGroup = { title: string; icon: LucideIcon; skills: string[] };

export const skillGroups: SkillGroup[] = [
  { title: "Programming Languages", icon: Code2, skills: ["Python", "C", "C++", "Java", "JavaScript"] },
  { title: "Web Development", icon: Globe, skills: ["HTML", "CSS", "React", "Streamlit"] },
  {
    title: "Artificial Intelligence",
    icon: BrainCircuit,
    skills: ["Generative AI", "Large Language Models (LLMs)", "Prompt Engineering", "AI Agents", "API Integration"],
  },
  { title: "Backend & Automation", icon: Workflow, skills: ["FastAPI", "REST APIs", "Make.com", "Workflow Automation"] },
  { title: "AI Platforms & Tools", icon: Wrench, skills: ["Google Gemini", "Sarvam AI", "GitHub", "VS Code"] },
  { title: "Currently Exploring", icon: Compass, skills: ["AI Agents", "Workflow Automation", "Generative AI"] },
];

export type EducationEntry = {
  institution: string;
  detail: string | null;
  campus: string | null;
  period: string;
  current: boolean;
};

// Newest first.
export const education: EducationEntry[] = [
  {
    institution: "Jawaharlal Nehru Technological University Kakinada (JNTUK)",
    detail: "Bachelor of Technology – B.Tech, Computer Science",
    campus: "Dhanekula Institute of Engineering & Technology, Vijayawada",
    period: "Jul 2024 – Jun 2028",
    current: true,
  },
  {
    institution: "S R Junior College",
    detail: "Intermediate, Science",
    campus: null,
    period: "Mar 2022 – Mar 2024",
    current: false,
  },
  {
    institution: "Kendriya Vidyalaya",
    detail: null,
    campus: null,
    period: "Mar 2012 – Mar 2022",
    current: false,
  },
];

export const focusAreas = ["Artificial Intelligence", "Software Development", "Automation"];

export type ProjectStatus = "In Progress" | "Completed" | "Concept" | "Exploring";

export type Project = {
  title: string;
  // Leave as null to show no status label.
  status: ProjectStatus | null;
  icon: LucideIcon;
  description: string;
  // A short "what I learned / current focus" line.
  focus: string;
  features: string[];
  stack: string[];
  // Add links when they are available; leave as null to hide the button.
  githubUrl: string | null;
  demoUrl: string | null;
};

export const projects: Project[] = [
  {
    title: "MyAI Call Assistant",
    status: "In Progress",
    icon: PhoneCall,
    description:
      "An AI-powered phone receptionist designed to answer incoming calls in Telugu and English when I am unavailable.",
    focus: "Current focus: handling calls in two languages and turning each one into a structured enquiry.",
    features: [
      "AI-powered incoming call handling",
      "Telugu and English conversation support",
      "Caller requirement collection",
      "Structured enquiry management",
      "Automated WhatsApp notifications",
      "Google Sheets integration for enquiry tracking",
    ],
    stack: ["Python", "FastAPI", "Google Gemini", "Sarvam AI", "Make.com", "WhatsApp API", "Google Sheets"],
    githubUrl: null,
    demoUrl: null,
  },
  {
    title: "AI Music Generator",
    status: "Completed",
    icon: Music,
    description:
      "An AI-powered music generation project that creates original music in classical, jazz and electronic genres with controllable emotional valence such as happy, sad and tense.",
    focus: "What I learned: generating music by genre and emotion, and evaluating its structure and emotional accuracy.",
    features: [
      "Genre-based music generation",
      "Emotion-controlled composition",
      "MIDI file generation",
      "Synthesized audio output",
      "Evaluation of musical structure and emotional accuracy",
    ],
    stack: ["Python", "AI Music Generation", "MIDI", "Audio Processing"],
    githubUrl: null,
    demoUrl: null,
  },
  {
    title: "Digital Mental Health & Psychological Support System",
    status: null,
    icon: HeartPulse,
    description:
      "An AI-powered platform designed to support the mental well-being of higher education students in a safe and stigma-free environment.",
    focus: "Focus: helping students assess their mental health and reach timely psychological support.",
    features: [
      "Mental health self-assessment",
      "Mood tracking",
      "Personalized wellness recommendations",
      "Timely psychological support",
    ],
    stack: [],
    githubUrl: null,
    demoUrl: null,
  },
  {
    title: "Smart File Organizer",
    status: "Completed",
    icon: FolderCog,
    description:
      "A Python-based desktop application that automatically organizes files into categories such as PDFs, images, videos, audio and documents.",
    focus: "What I worked with: file handling in Python, SHA-256 hashing to detect duplicates, and a simple GUI.",
    features: [
      "Automatic sorting into file categories",
      "Duplicate detection using SHA-256 hashing",
      "File activity history",
      "Undo option",
      "Simple, user-friendly GUI",
    ],
    stack: ["Python", "SHA-256 Hashing", "Desktop GUI"],
    githubUrl: null,
    demoUrl: null,
  },
  {
    title: "ReLoop AI",
    status: "Concept",
    icon: Recycle,
    description:
      "An intelligent e-waste identification and digital recycling passport concept designed to support electronic waste classification and responsible recycling.",
    focus: "Current focus: shaping how e-waste identification and a digital recycling passport could work together.",
    features: ["E-waste identification", "Digital recycling passport", "Support for responsible recycling"],
    stack: [],
    githubUrl: null,
    demoUrl: null,
  },
  {
    title: "AI Agent & Automation Projects",
    status: "Exploring",
    icon: Bot,
    description:
      "Exploring intelligent AI agents that can research information, analyse results, verify facts and automate repetitive tasks using AI models and workflow automation platforms.",
    focus: "Current focus: combining AI models with workflow automation platforms to take over repetitive tasks.",
    features: ["Information research", "Result analysis", "Fact verification", "Automation of repetitive tasks"],
    stack: ["AI Models", "AI Agents", "Workflow Automation"],
    githubUrl: null,
    demoUrl: null,
  },
];

export type Certificate = {
  // Shown above the title, e.g. "Certificate" or a project label.
  label: string;
  title: string;
  issuer: string;
  note: string;
  // Fill these in later; empty values show a "to be added" placeholder.
  date: string | null;
  imageUrl: string | null;
  verifyUrl: string | null;
};

export const certificates: Certificate[] = [
  {
    label: "Internship / training certificate",
    title: "Generative AI Internship / Training",
    issuer: "Tech Vedhu",
    note: "Practical training in Generative AI.",
    date: null,
    imageUrl: null,
    verifyUrl: null,
  },
  {
    label: "Project completed during Generative AI training",
    title: "AI Music Generation Project",
    issuer: "Tech Vedhu",
    note: "Built as the practical project of the training.",
    date: null,
    imageUrl: null,
    verifyUrl: null,
  },
];

export const journey = [
  {
    title: "Academic journey in Computer Science",
    text: "Began B.Tech in Computer Science at Dhanekula Institute of Engineering & Technology (JNTUK) after school at Kendriya Vidyalaya and Intermediate at S R Junior College.",
  },
  {
    title: "Learning programming and web development",
    text: "Built foundations in programming languages and started working with web technologies.",
  },
  {
    title: "Exploring Artificial Intelligence and Generative AI",
    text: "Started exploring large language models, prompt engineering and how AI can be applied in practice.",
  },
  {
    title: "Practical AI training and projects",
    text: "Completed Generative AI training with Tech Vedhu, including the AI music generation project.",
  },
  {
    title: "Building MyAI Call Assistant",
    text: "Working on an AI phone receptionist that handles calls in Telugu and English.",
  },
  {
    title: "What's next",
    text: "Continuing to explore AI, automation and emerging technologies through new projects.",
  },
];
