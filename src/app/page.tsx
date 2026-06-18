const jobs = [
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

const studies = [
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

const projects = [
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

function Peaks() {
  return (
    <svg
      className="hero-peaks"
      viewBox="0 0 960 540"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="960" height="540" fill="#BA2D0B" />
      <path d="M0 422L96 410L192 442L288 426L384 439L480 444L576 406L672 433L768 447L864 430L960 433L960 541L864 541L768 541L672 541L576 541L480 541L384 541L288 541L192 541L96 541L0 541Z" fill="#3e5559" />
      <path d="M0 430L96 456L192 468L288 463L384 449L480 467L576 432L672 465L768 452L864 436L960 453L960 541L864 541L768 541L672 541L576 541L480 541L384 541L288 541L192 541L96 541L0 541Z" fill="#324349" />
      <path d="M0 487L96 452L192 460L288 477L384 460L480 456L576 474L672 484L768 466L864 452L960 474L960 541L864 541L768 541L672 541L576 541L480 541L384 541L288 541L192 541L96 541L0 541Z" fill="#273138" />
      <path d="M0 497L96 489L192 504L288 474L384 483L480 488L576 481L672 504L768 496L864 487L960 494L960 541L864 541L768 541L672 541L576 541L480 541L384 541L288 541L192 541L96 541L0 541Z" fill="#0d0e13" />
      <path d="M0 505L96 517L192 505L288 501L384 509L480 511L576 525L672 499L768 517L864 505L960 503L960 541L864 541L768 541L672 541L576 541L480 541L384 541L288 541L192 541L96 541L0 541Z" fill="#0d0e13" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <a href="#home" className="brand">
            Morales
          </a>

          <nav className="topbar-nav" aria-label="Primary">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section id="home" className="hero-section">
        <Peaks />

        <div className="hero-grid page-width">
          <div className="hero-copy">
            <p className="eyebrow">Computer Science @ NTNU</p>
            <h1>Hector Mendana Morales</h1>
            <div className="hero-rule" />
            <p className="hero-role">Developer @ MAKE NTNU</p>
            <p className="hero-stack">Java | Python | TypeScript | C#</p>
          </div>

          <div id="contact" className="hero-contact">
            <p>hmmoralesdev@gmail.com</p>
            <a href="https://github.com/HectorMM5" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </section>

      <section id="experience" className="experience-grid page-width section-gap">
        <div>
          <h2 className="section-title">Professional Experience</h2>
          <ul className="card-list">
            {jobs.map((job) => (
              <li key={job.company} className="card">
                <h3>{job.company}</h3>
                <h4>{job.role}</h4>
                <p className="meta-text">{job.period}</p>
                <ul className="bullet-list">
                  {job.highlights.map((highlight) => (
                    <li key={`${job.company}-${highlight}`}>{highlight}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className="experience-divider" aria-hidden="true" />

        <div>
          <h2 className="section-title">Education</h2>
          <ul className="card-list">
            {studies.map((study) => (
              <li key={study.school} className="card">
                <h3>{study.school}</h3>
                <h4>{study.studyName}</h4>
                <p className="meta-text">{study.period}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="projects" className="page-width section-gap projects-section">
        <h2 className="section-title">Projects</h2>
        <ul className="card-list">
          {projects.map((project) => (
            <li key={project.name} className="card">
              <h3>{project.name}</h3>
              <h4>{project.about}</h4>
              <p className="meta-text">{project.stack}</p>
              <ul className="bullet-list">
                {project.highlights.map((highlight) => (
                  <li key={`${project.name}-${highlight}`}>{highlight}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <div className="wip-banner">This website is a work in progress</div>
    </main>
  );
}
