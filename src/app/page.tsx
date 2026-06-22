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
      "Task-management app for small-medium size teams. Allows registration of tasks with multiple metrics; such as priority-level and workload rating. Tasks can be claimed by users or be automatically assigned.",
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
      "Social media app (work in progress), using the BlueSky API to get content. Web interface built with React. Automatic fetching of new posts while keeping local storage usage low.",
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
      "Desktop board-game app with the classic games Snakes & Ladders and a simple Ludo game. Made with custom graphics, animations and dynamic board generation.",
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
      "Cooking assistant app that allows registration of ingredients and recipes. Dynamically generates cooking suggestions based on the available items. Built with a CLI.",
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
      "This site presents my work experience, education and projects. The original version was built with Vue 3 and Vite, and this version rewrites it in Next.js.",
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
