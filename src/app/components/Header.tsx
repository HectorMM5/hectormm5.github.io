import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.topbar}>
      <div className={styles.topbarInner}>
        <a href="#home" className={styles.brand}>
          Morales
        </a>

        <nav className={styles.topbarNav} aria-label="Primary">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
