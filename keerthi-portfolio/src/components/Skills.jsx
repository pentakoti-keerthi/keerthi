import "./Skills.css";

function Skills() {
  return (
    <section id="skills" className="skills">

      <div className="skills-container">

        {/* Heading */}
        <div className="skills-heading">
          <p className="skills-small-title">MY EXPERTISE</p>

          <h2>
            Skills & <span>Technologies</span>
          </h2>

          <p className="skills-intro">
            Technologies and tools I use to build practical software,
            web, embedded, and IoT solutions.
          </p>

          <div className="skills-line"></div>
        </div>


        {/* Skills Grid */}
        <div className="skills-grid">

          {/* Programming */}
          <div className="skill-card">

            <div className="skill-card-top">
              <div className="skill-icon">⌘</div>

              <div>
                <h3>Programming</h3>
                <p>Core programming languages</p>
              </div>
            </div>

            <div className="skill-tags">
              <span>C</span>
              <span>Python</span>
              <span>Java</span>
              <span>JavaScript</span>
            </div>

          </div>


          {/* Web Development */}
          <div className="skill-card">

            <div className="skill-card-top">
              <div className="skill-icon">◇</div>

              <div>
                <h3>Web Development</h3>
                <p>Frontend & backend technologies</p>
              </div>
            </div>

            <div className="skill-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React.js</span>
              <span>Node.js</span>
            </div>

          </div>


          {/* Embedded & IoT */}
          <div className="skill-card">

            <div className="skill-card-top">
              <div className="skill-icon">◈</div>

              <div>
                <h3>Embedded & IoT</h3>
                <p>Hardware & connected systems</p>
              </div>
            </div>

            <div className="skill-tags">
              <span>Arduino</span>
              <span>IoT</span>
              <span>Embedded Systems</span>
              <span>Sensors</span>
            </div>

          </div>


          {/* Tools */}
          <div className="skill-card">

            <div className="skill-card-top">
              <div className="skill-icon">✦</div>

              <div>
                <h3>Tools & Platforms</h3>
                <p>Development & productivity tools</p>
              </div>
            </div>

            <div className="skill-tags">
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
              <span>Postman</span>
              <span>MongoDB</span>
            </div>

          </div>

        </div>


        {/* Bottom Highlight */}
        <div className="skills-bottom">

          <span className="skills-bottom-icon">✧</span>

          <p>
            Always learning. Always building. Always improving.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Skills;