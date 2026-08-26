import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="navbar-logo">
        <span className="logo-main">Pentakoti Keerthi</span>
        <span className="logo-dot">.</span>
      </div>

      {/* Navigation */}
      <ul className="navbar-links">

        <li>
          <a href="#home">
            <span className="nav-icon">✦</span>
            Home
          </a>
        </li>

        <li>
          <a href="#about">
            <span className="nav-icon">✦</span>
            About
          </a>
        </li>

        <li>
          <a href="#skills">
            <span className="nav-icon">✦</span>
            Skills
          </a>
        </li>

        <li>
          <a href="#projects">
            <span className="nav-icon">✦</span>
            Projects
          </a>
        </li>
        <li>
          <a href="#certifications">
            <span className="nav-icon">✦</span>
            Certifications</a>
        </li>

        <li>
          <a href="#education">
            <span className="nav-icon">✦</span>
            Education
          </a>
        </li>
        <a href="#workshops">
            <span className="nav-icon">✦</span>
            Workshops</a>
        <li>
          <a href="#contact" className="contact-btn">
            Let's Talk <span>↗</span>
          </a>
        </li>
        

      </ul>

    </nav>
  );
}

export default Navbar;