import "./Hero.css";
function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">

        <div className="profile-image-container">
          <img
            src="/images/p.jpg"
            alt="Pentakoti Keerthi"
            className="profile-image"
          />
        </div>

        <p className="hero-greeting">Hello, I'm</p>

        <h1>Pentakoti Keerthi</h1>

        <h2>Electronics & Communication Engineering Graduate</h2>

        <p className="hero-description">
          Passionate about Software Development, Embedded Systems and IoT.
          I enjoy building practical projects using modern technologies.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            View My Projects
          </a>

          <a href="/resume.pdf" className="btn secondary-btn" download>
            Download Resume
          </a>
        </div>

      </div>
    </section>
  );
}

export default Hero;