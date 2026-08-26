import React from "react";
import "./Internships.css";

function Internship() {
  const internships = [
    {
      title: "Full-stack Development",
      company: "Edunet Foundation",
      duration: "1-month – 2025",
      description:
        "-A Tack which is related to Front-end and Back-end technologies.",
      skills: ["HTML", "CSS", "React.js"],
    },

    {
      title: "Artificial Intelligence & Machine Learning",
      company: "Edunet Foundation",
      duration: "6 Weeks – 2024",
      description:
        "Completed a 6-week internship focused on Artificial Intelligence and Machine Learning concepts, gaining practical exposure to AI/ML technologies and applications.",
      skills: ["Python", "AI", "Machine Learning"],
    },
    {
      title: "Embedded Systems & IoT",
      company: "NSIC Hyderabad",
      duration: "1 Month – 2024",
      description:
        "Completed hands-on training in Embedded Systems and Internet of Things, working with microcontrollers, sensors, and IoT-based applications.",
      skills: ["Embedded Systems", "IoT", "Arduino"],
    },
  ];

  return (
    <section id="internship" className="internship-section">
      <div className="internship-container">

        <h2 className="section-title">Internships</h2>
        <p className="section-subtitle">
          Practical experience and technical learning
        </p>

        <div className="internship-grid">
          {internships.map((internship, index) => (
            <div className="internship-card" key={index}>

              <div className="internship-icon">
                💼
              </div>

              <div className="internship-content">
                <h3>{internship.title}</h3>

                <h4>{internship.company}</h4>

                <span className="internship-duration">
                  {internship.duration}
                </span>

                <p>{internship.description}</p>

                <div className="internship-skills">
                  {internship.skills.map((skill, skillIndex) => (
                    <span key={skillIndex}>{skill}</span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Internship;