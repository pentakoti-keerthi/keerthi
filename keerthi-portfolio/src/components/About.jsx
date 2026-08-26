import "./About.css";

function About() {
  return (
    <section id="about" className="about">

      <div className="about-container">

        {/* Section Heading */}
        <div className="about-heading">
          <p className="about-small-title">ABOUT ME</p>

          <h2>
            Turning Ideas Into <span>Technology</span>
          </h2>

          <div className="about-line"></div>
        </div>

        {/* About Content */}
        <div className="about-content">

          <div className="about-text">

            <p>
              I am <strong>Pentakoti Keerthi</strong>, an Electronics and
              Communication Engineering graduate with a strong interest in
              Software Development, Embedded Systems, and Internet of Things.
            </p>

            <p>
              I enjoy combining my knowledge of electronics and programming
              to build practical and meaningful projects. I have worked with
              technologies such as <strong>C, Python, Java, JavaScript,
              React.js</strong>, and IoT-based systems.
            </p>

            <p>
              I am always interested in learning new technologies,
              improving my problem-solving skills, and creating solutions
              that can make a real-world impact.
            </p>

            <div className="about-buttons">
              <a href="#contact" className="about-btn primary-about-btn">
                Let's Connect <span>↗</span>
              </a>

              <a href="#projects" className="about-btn secondary-about-btn">
                Explore My Work
              </a>
            </div>

          </div>

          {/* About Highlights */}
          <div className="about-highlights">

            <div className="about-card">
              <span className="about-card-icon">⌘</span>

              <div>
                <h3>Software Development</h3>
                <p>
                  Building responsive and user-friendly web applications.
                </p>
              </div>
            </div>

            <div className="about-card">
              <span className="about-card-icon">◇</span>

              <div>
                <h3>Embedded & IoT</h3>
                <p>
                  Creating practical hardware and IoT-based solutions.
                </p>
              </div>
            </div>

            <div className="about-card">
              <span className="about-card-icon">✦</span>

              <div>
                <h3>Continuous Learning</h3>
                <p>
                  Exploring new technologies and improving my skills.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;