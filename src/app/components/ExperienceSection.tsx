import type { Education, Experience } from "../types/profile";

type ExperienceSectionProps = {
  jobs: Experience[];
  studies: Education[];
};

export function ExperienceSection({ jobs, studies }: ExperienceSectionProps) {
  return (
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
  );
}
