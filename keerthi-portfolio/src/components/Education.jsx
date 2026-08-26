import React from "react";
import "./Education.css";

function Education() {
  const education = [
    {
      degree: "B.Tech – Electronics and Communication Engineering",
      institution: "Ramachandra College of Engineering",
      duration: "2022 – 2026",
      score: "CGPA: 7.67",
      icon: "🎓",
    },
    {
      degree: "Intermediate – MPC",
      institution: "Narayana Junior College",
      duration: "2020 – 2022",
      score: "Percentage: 86%",
      icon: "📚",
    },
    {
      degree: "10th Standard",
      institution: "Amalodbhavi English Medium School",
      duration: "2020",
      score: "Percentage: 76%",
      icon: "🏫",
    },
  ];

  return (
    <section id="education" className="education">
      <div className="education-container">

        <h2>Education</h2>

        <p className="education-subtitle">
          My academic journey and educational background
        </p>

        <div className="education-list">
          {education.map((item, index) => (
            <div className="education-card" key={index}>

              <div className="education-icon">
                {item.icon}
              </div>

              <div className="education-content">
                <h3>{item.degree}</h3>

                <h4>{item.institution}</h4>

                <p className="education-duration">
                  {item.duration}
                </p>

                <p className="education-score">
                  {item.score}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Education;