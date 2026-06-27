import styles from "./ContactFooter.module.css";

type ContactFooterProps = {
  email: string;
  githubUrl: string;
};

export function ContactFooter({ email, githubUrl }: ContactFooterProps) {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={`page-width ${styles.footerInner}`}>
        <div className={styles.spacer} aria-hidden="true" />

        <div className={styles.contactBlock}>
          <p className={styles.label}>Contact</p>

          <div className={styles.links}>
            <a href={`mailto:${email}`} className={styles.link}>
              {email}
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.link}
            >
              GitHub
            </a>
          </div>
        </div>

        <div className={styles.actions}>
          <a href="#home" className={styles.backToTop}>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
