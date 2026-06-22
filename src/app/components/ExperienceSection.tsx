import type { Education, Experience } from "../types/profile";
import styles from "./ExperienceSection.module.css";

type ExperienceSectionProps = {
  jobs: Experience[];
  studies: Education[];
};

export function ExperienceSection({ jobs, studies }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className={`${styles.experienceGrid} page-width section-gap`}
    >
      <div>
        <h2 className="section-title">Professional Experience</h2>
        <ul className={styles.cardList}>
          {jobs.map((job) => (
            <li key={job.company} className={styles.card}>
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

      <div className={styles.experienceDivider} aria-hidden="true" />

      <div>
        <h2 className="section-title">Education</h2>
        <ul className={styles.cardList}>
          {studies.map((study) => (
            <li key={study.school} className={styles.card}>
              <h3>{study.school}</h3>
              <h4>{study.studyName}</h4>
              <p className="meta-text">{study.period}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
