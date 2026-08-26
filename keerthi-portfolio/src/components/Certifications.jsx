import React from "react";
import "./Certifications.css";

function Certifications() {
  const certifications = [
    {
      title: "C Programming for Everyone",
      platform: "Coursera",
      icon: "💻",
    },
    {
      title: "Python Basic",
      platform: "Coursera",
      icon: "🐍",
    },
    {
      title: "Welcome to ServiceNow",
      platform: "ServiceNow",
      icon: "☁️",
    },
    {
      title: "Certified System Administrator (CSA)",
      platform: "ServiceNow",
      icon: "⚙️",
    },
    {
      title: "Web Development for Beginners",
      platform: "Simplilearn SkillUp",
      icon: "🌐",
    },
    {
      title: "Introduction to HTML & CSS",
      platform: "Simplilearn SkillUp",
      icon: "🎨",
    },
    {
      title: "Java Fundamentals",
      platform: "Simplilearn SkillUp",
      icon: "☕",
    },
    {
      title: "JavaScript for Beginners",
      platform: "Simplilearn SkillUp",
      icon: "📜",
    },
    {
      title: "Artificial Intelligence & Machine Learning",
      platform: "Edunet",
      icon: "🤖",
    },
  ];

  return (
    <section id="certifications" className="certifications">
      <div className="certifications-container">
        <h2>Certifications</h2>
        <p className="certifications-subtitle">
          Professional certifications and courses I have completed
        </p>

        <div className="certifications-grid">
          {certifications.map((certification, index) => (
            <div className="certification-card" key={index}>
              <div className="certification-icon">
                {certification.icon}
              </div>

              <div className="certification-content">
                <h3>{certification.title}</h3>
                <p>{certification.platform}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;