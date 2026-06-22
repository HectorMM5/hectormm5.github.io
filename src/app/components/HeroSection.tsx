import { Peaks } from "./Peaks";
import styles from "./HeroSection.module.css";

type HeroSectionProps = {
  email: string;
  githubUrl: string;
};

export function HeroSection({ email, githubUrl }: HeroSectionProps) {
  return (
    <section id="home" className={styles.heroSection}>
      <Peaks className={styles.heroPeaks} />

      <div className={`${styles.heroGrid} page-width`}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Computer Science @ NTNU</p>
          <h1>Hector Mendana Morales</h1>
          <div className={styles.heroRule} />
          <p className={styles.heroRole}>Developer @ MAKE NTNU</p>
          <p className={styles.heroStack}>Java | Python | TypeScript | C#</p>
        </div>

        <div id="contact" className={styles.heroContact}>
          <p>{email}</p>
          <a href={githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
