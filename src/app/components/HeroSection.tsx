import { Peaks } from "./Peaks";

type HeroSectionProps = {
  email: string;
  githubUrl: string;
};

export function HeroSection({ email, githubUrl }: HeroSectionProps) {
  return (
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
          <p>{email}</p>
          <a href={githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
