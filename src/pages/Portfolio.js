import React from "react";
import Project from "../components/Project";

function Portfolio() {
const projects = [
  { 
    title: "Hotel Appointment System", 
    description: "CRUD based web app using PHP & MySQL", 
    tech: "PHP, MySQL, HTML, CSS",
  },
  { 
    title: "Accessory Website", 
    description: "Accessory website using HTML and CSS", 
    tech: "HTML, CSS",
  },
  { 
    title: "FS Practical App", 
    description: "Full stack app from practicals", 
    tech: "React, Node.js",
  }
];

  return (
    <section className="portfolio">
      <h2>My Projects</h2>
      <div className="projects">
        {projects.map((p, i) => (
          <Project key={i} project={p} />
        ))}
    </div>
    </section>
  );
}


export default Portfolio;
