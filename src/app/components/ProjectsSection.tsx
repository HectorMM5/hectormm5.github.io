"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { Project } from "../types/profile";
import styles from "./ProjectsSection.module.css";

type ProjectsSectionProps = {
  projects: Project[];
};

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <>
      <section
        id="projects"
        className={`page-width section-gap ${styles.projectsSection}`}
      >
        <h2 className="section-title">Projects</h2>
        <ul className={styles.projectGrid}>
          {projects.map((project) => (
            <li key={project.name} className={styles.projectCard}>
              <button
                type="button"
                className={styles.projectCardButton}
                onClick={() => setSelectedProject(project)}
              >
                {project.imageUrl ? (
                  <div className={styles.projectCardMedia}>
                    <Image
                      src={project.imageUrl}
                      alt=""
                      fill
                      sizes="(max-width: 800px) 100vw, 50vw"
                      className={styles.projectCardImage}
                    />
                  </div>
                ) : (
                  <div
                    className={`${styles.projectCardMedia} ${styles.projectCardPlaceholder}`}
                    aria-hidden="true"
                  >
                    <span>Project preview</span>
                  </div>
                )}

                <div className={styles.projectCardBody}>
                  <h3 className={styles.projectCardTitle}>{project.name}</h3>
                  <p className={`meta-text ${styles.projectCardStack}`}>{project.stack}</p>
                  <p className={styles.projectCardCopy}>{project.about}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {selectedProject ? (
        <div
          className={styles.projectDialogBackdrop}
          role="presentation"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className={styles.projectDialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.projectDialogClose}
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              x
            </button>

            <div className={styles.projectDialogMediaShell}>
              {selectedProject.imageUrl ? (
                <div className={styles.projectCardMedia}>
                  <Image
                    src={selectedProject.imageUrl}
                    alt=""
                    fill
                    sizes="(max-width: 800px) 100vw, 720px"
                    className={styles.projectCardImage}
                  />
                </div>
              ) : (
                <div
                  className={`${styles.projectCardMedia} ${styles.projectCardPlaceholder}`}
                  aria-hidden="true"
                >
                  <span>Project preview</span>
                </div>
              )}
            </div>

            <div className={styles.projectDialogBody}>
              <p className={styles.projectDialogLabel}>Project</p>
              <h3 id="project-dialog-title" className={styles.projectDialogTitle}>
                {selectedProject.name}
              </h3>
              <p className={`meta-text ${styles.projectCardStack}`}>{selectedProject.stack}</p>
              <p className={styles.projectDialogCopy}>{selectedProject.details}</p>
              <ul className="bullet-list">
                {selectedProject.highlights.map((highlight) => (
                  <li key={`${selectedProject.name}-${highlight}`}>{highlight}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
