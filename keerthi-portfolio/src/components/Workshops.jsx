import React from "react";
import "./Workshops.css";

function Workshops() {
  const workshops = [
    {
      title: "Node MCU Workshop",
      organization: "CSC Academy",
      duration: "2 Days",
      year: "2024",
      icon: "🔌",
    },
    {
      title: "PCB Workshop",
      organization: "IETE, Vijayawada",
      duration: "6 Days",
      year: "2023",
      icon: "⚡",
    },
    {
      title: "Industrial Embedded Systems & IoT",
      organization: "Technical Workshop",
      duration: "1 Day",
      year: "2025",
      icon: "🤖",
    },
  ];

  return (
    <section id="workshops" className="workshops">
      <div className="workshops-container">

        <h2>Workshops</h2>

        <p className="workshops-subtitle">
          Technical workshops and hands-on learning experiences
        </p>

        <div className="workshops-grid">
          {workshops.map((workshop, index) => (
            <div className="workshop-card" key={index}>

              <div className="workshop-icon">
                {workshop.icon}
              </div>

              <div className="workshop-content">
                <h3>{workshop.title}</h3>

                <h4>{workshop.organization}</h4>

                <div className="workshop-details">
                  <span>{workshop.duration}</span>
                  <span>{workshop.year}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Workshops;