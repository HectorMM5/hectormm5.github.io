import { AboutSection } from "./components/AboutSection";
import { ContactFooter } from "./components/ContactFooter";
import { ExperienceSection } from "./components/ExperienceSection";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { WipBanner } from "./components/WipBanner";
import type { Education, Experience, Project } from "./types/profile";

const email = "hmmoralesdev@gmail.com";
const githubUrl = "https://github.com/HectorMM5";
const biography =
  "I am a Computer Engineering student at NTNU, with an interest for software and cybersecurity. I have worked with projects across the full stack, and have great experience with Java, Python and TypeScript.";

const jobs: Experience[] = [
  {
    company: "MAKE NTNU",
    role: "Developer",
    period: "Jan 2026 - Present",
    highlights: [
      "Built internal tools for member workflows",
      "Worked in a team with code reviews and sprints",
    ],
  },
  {
    company: "Horten vgs.",
    role: "Language Teacher",
    period: "Oct 2023 - June 2024",
    highlights: [
      "Helped foreign students learn the Norwegian language",
      "Preparation and execution of simple lectures",
      "Reviewing learning exercises",
    ],
  },
];

const studies: Education[] = [
  {
    school: "NTNU",
    studyName: "Bachelor in Computer Science",
    period: "Aug 2024 - Present",
  },
  {
    school: "Horten vgs.",
    studyName: "Environment and Science line",
    period: "Aug 2021 - June 2024",
  },
];

const projects: Project[] = [
  {
    name: "H.O.M.E System",
    about:
      "A team task-management system built for smaller organizations, with structured task registration, workload tracking, and both manual and automatic task assignment.",
    details:
      "H.O.M.E System was built as a task-management application for teams that need a clearer overview of work distribution. It supports registering tasks with useful metrics such as priority and workload, and lets tasks either be claimed manually or assigned automatically. My work included database design, the implementation of an external database solution, and performance improvements through the use of an in-memory H2 database.",
    stack: "Java | MySQL | JavaFX | Maven",
    highlights: [
      "Massively increased performance by implementation of in-memory H2-database",
      "Designed and implemented external database",
      "Participated in development of the task-allocation system",
    ],
  },
  {
    name: "BlueSky-clone",
    about:
      "An ongoing social media project inspired by BlueSky, combining a React frontend with a Python backend to fetch and present live content with efficient local storage use.",
    details:
      "This project is a work-in-progress social media application inspired by BlueSky. It combines a TypeScript and React frontend with a Python backend built on FastAPI, and focuses on fetching and presenting content while keeping local storage usage under control. A major part of the work has been understanding and integrating with the BlueSky API directly from open-source code due to limited documentation.",
    stack:
      "React | Python | TypeScript | FastAPI | Docker | Docker Compose | HTML | CSS",
    highlights: [
      "Analyzed the API open-source code directly due to limited documentation",
      "Combines Python backend API interaction with a TypeScript frontend over FastAPI",
      "Learning project to familiarize myself with React, Docker and Docker Compose",
    ],
  },
  {
    name: "Nettdetektivene",
    about:
      "A classroom mystery game platform for schools, where teachers manage classes and students progress through interactive activities and weekly mystery submissions.",
    details:
      "Nettdetektivene is a full-stack group project built for classroom use. It includes separate teacher and student flows, classroom management, authentication, world-based progression, weekly mystery prompts, media uploads, and seeded local test data. The stack combines a Nuxt frontend with a Spring Boot backend, Dockerized local infrastructure, and object storage through MinIO.",
    stack: "Nuxt | Vue | TypeScript | Java | Spring Boot | MySQL | MinIO | Docker Compose",
    highlights: [
      "Built role-specific flows for teachers and students",
      "Integrated classroom progression, weekly mystery prompts, and media handling",
      "Runs locally as a complete multi-service stack with Docker Compose",
    ],
  },
  {
    name: "Internal Control System",
    about:
      "A multi-tenant internal control system for restaurants and bars, built as a semester project with authentication, testing, and CI/CD requirements.",
    details:
      "This project was developed for the IDATT2105 semester assignment at NTNU. The goal was to build a digital internal control system for hospitality businesses, with secure authentication and authorization, persistent data storage, testing, CI/CD, and attention to OWASP and accessibility requirements. The solution uses a Nuxt frontend and Spring Boot backend, and is designed to run as a containerized full stack.",
    stack: "Nuxt | Vue | TypeScript | Java | Spring Boot | MySQL | JWT | Docker Compose",
    highlights: [
      "Built to satisfy security, testing, CI/CD, and accessibility requirements",
      "Implements authenticated multi-tenant backend flows with JWT",
      "Developed as a full-stack team project for restaurants and bars",
    ],
  },
  {
    name: "Board-game",
    about:
      "A desktop board-game application featuring Snakes & Ladders and Ludo, with custom visuals, animated gameplay, and dynamically generated boards.",
    details:
      "Board-game is a desktop application built around classic board games, currently including Snakes & Ladders and a simple Ludo implementation. The project uses custom graphics, animation, and dynamic board generation to make the gameplay more engaging. It was also designed with reuse in mind through abstractions and patterns such as MVC, Observer, Factory, Singleton, and Facade, with persistent player statistics and extensive testing.",
    stack: "Java | JavaFX | JUnit | JSON | CSV | Maven",
    highlights: [
      "Abstract classes allow code reusability between games",
      "Uses MVC structure and several design patterns, such as Observer, Factory, Singleton and Facade",
      "Allows custom board import and player profile statistics persisted between sessions",
      "Built with extensive testing",
    ],
  },
  {
    name: "Food Registry Application",
    about:
      "A command-line grocery and recipe manager that keeps track of fridge contents, recipes, expiry dates, and what meals can be made with the available ingredients.",
    details:
      "Food Registry Application is a Java CLI project built around grocery management and recipe planning. Users can register and manage groceries, inspect expired items, store recipes, and determine what can be cooked from the current inventory. The project emphasizes object-oriented design, modular structure, and solid test coverage as part of the NTNU IDATT1003 course.",
    stack: "Java | JUnit | Maven",
    highlights: [
      "Supports both grocery tracking and recipe management in one CLI flow",
      "Can determine which recipes are possible from the current fridge contents",
      "Built around modular object-oriented design with dedicated tests",
    ],
  },
  {
    name: "CRDT Library",
    about:
      "A collaborative editing proof of concept demonstrating state-based CRDTs across browser tabs over secure WebSockets.",
    details:
      "This networking project explores conflict-free replicated data types in practice. It includes a C++23 server using uWebSockets over TLS and a browser client that syncs a PN-counter, an RGA list, and an RGA text editor. The system is designed so local edits can still converge after reconnecting, making it a hands-on study of distributed state merging and synchronization.",
    stack: "C++23 | uWebSockets | OpenSSL | CMake | JavaScript | HTML",
    highlights: [
      "Implements multiple CRDT structures, including PN-counter and RGA variants",
      "Supports offline edits that converge again after reconnecting",
      "Uses a TLS WebSocket server that also serves the client application",
    ],
  },
  {
    name: "Portfolio website",
    about:
      "A personal portfolio site designed to present my background and projects clearly, rebuilt from an earlier Vue version into a simpler Next.js app.",
    details:
      "This portfolio site is built to present my experience, education, and personal projects in a clear and structured way. The current version is a rewrite of an earlier Vue 3 and Vite implementation, now rebuilt with Next.js and React. The project focuses on keeping the content data-driven, the layout easier to maintain, and the overall deployment flow simpler.",
    stack: "Next.js | React | TypeScript | Tailwind CSS",
    highlights: [
      "Rewrite of the original portfolio into a Next.js App Router project",
      "Keeps the content data-driven for easy expansion",
      "Preserves the existing visual direction while simplifying deployment",
    ],
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <Header />
      <HeroSection email={email} githubUrl={githubUrl} />
      <AboutSection biography={biography} />
      <ExperienceSection jobs={jobs} studies={studies} />
      <ProjectsSection projects={projects} />
      <ContactFooter email={email} githubUrl={githubUrl} />
      <WipBanner />
    </main>
  );
}
