export function Header() {
  return (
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
  );
}
