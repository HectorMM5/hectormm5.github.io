import { ExperienceSection } from "./components/ExperienceSection";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { WipBanner } from "./components/WipBanner";
import type { Education, Experience, Project } from "./types/profile";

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
    name: "Kitchen helper",
    about:
      "A command-line cooking assistant that tracks ingredients, stores recipes, and suggests what to make based on what is currently available.",
    details:
      "Kitchen helper is a CLI-based cooking assistant designed to make everyday planning easier. It lets users register ingredients and recipes, then generates suggestions based on what is currently available. The project was built with a strong focus on encapsulation, cohesion, and usability, while also handling practical details such as converting between different measurement units correctly.",
    stack: "Java | JUnit | Maven",
    highlights: [
      "Built around proper encapsulation, high cohesion and loose coupling",
      "Handles different metrics correctly, such as litres and millilitres",
      "Designed for a user-friendly interactive flow",
      "Built with high test coverage and destructive testing",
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
      <HeroSection
        email="hmmoralesdev@gmail.com"
        githubUrl="https://github.com/HectorMM5"
      />
      <ExperienceSection jobs={jobs} studies={studies} />
      <ProjectsSection projects={projects} />
      <WipBanner />
    </main>
  );
}
