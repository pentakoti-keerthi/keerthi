import "./Projects.css";

function Projects() {
  return (
    <section id="projects" className="projects">

      <div className="projects-header">
        <p>MY PROJECTS</p>

        <h2>
          Things I've <span>Built</span>
        </h2>

        <div className="projects-divider"></div>
      </div>

      <div className="projects-container">

        <div className="project-card">
          <div className="project-icon">01</div>

          <h3>CareCraze Website</h3>

          <p>
            A responsive website project focused on creating a simple,
            user-friendly digital experience using modern web technologies.
          </p>

          <div className="project-tech">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React.js</span>
          </div>

          <a href="#" className="project-button">
            View Project →
          </a>
        </div>


        <div className="project-card">
          <div className="project-icon">02</div>

          <h3>Online Car Craze Website</h3>

          <p>
            A car-focused web application developed using React.js with
            API testing and integration using Postman.
          </p>

          <div className="project-tech">
            <span>React.js</span>
            <span>JavaScript</span>
            <span>Postman</span>
          </div>

          <a href="#" className="project-button">
            View Project →
          </a>
        </div>


        <div className="project-card">
          <div className="project-icon">03</div>

          <h3>Multi Pet Tracking System</h3>

          <p>
            An IoT-based project designed to track and monitor pets using
            connected hardware, sensors, and embedded technologies.
          </p>

          <div className="project-tech">
            <span>IoT</span>
            <span>Arduino</span>
            <span>Sensors</span>
          </div>

          <a href="#" className="project-button">
            View Project →
          </a>
        </div>


        <div className="project-card">
          <div className="project-icon">04</div>

          <h3>Smart Home Automation</h3>

          <p>
            An IoT-based automation project designed to control home
            appliances and improve convenience and safety.
          </p>

          <div className="project-tech">
            <span>IoT</span>
            <span>Arduino</span>
            <span>Embedded</span>
          </div>

          <a href="#" className="project-button">
            View Project →
          </a>
        </div>


        <div className="project-card">
          <div className="project-icon">05</div>

          <h3>Pulse Sensor Detector</h3>

          <p>
            A sensor-based system developed using Arduino UNO to detect
            pulse information and transmit data through Bluetooth.
          </p>

          <div className="project-tech">
            <span>Arduino UNO</span>
            <span>Bluetooth</span>
            <span>Sensor</span>
          </div>

          <a href="#" className="project-button">
            View Project →
          </a>
        </div>


        <div className="project-card">
          <div className="project-icon">06</div>

          <h3>Water Level Detection</h3>

          <p>
            An embedded system that detects water levels using sensors
            and Arduino Nano and provides an alert when required.
          </p>

          <div className="project-tech">
            <span>Arduino Nano</span>
            <span>Sensor</span>
            <span>Embedded</span>
          </div>

          <a href="#" className="project-button">
            View Project →
          </a>
        </div>

      </div>

    </section>
  );
}

export default Projects;