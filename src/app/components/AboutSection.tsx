import styles from "./AboutSection.module.css";

type AboutSectionProps = {
  biography: string;
};

export function AboutSection({ biography }: AboutSectionProps) {
  return (
    <section id="about" className={`page-width section-gap ${styles.aboutSection}`}>
      <p className={styles.eyebrow}>Before the timeline</p>
      <h2 className="section-title">About Me</h2>
      <p className={styles.biography}>{biography}</p>
    </section>
  );
}
