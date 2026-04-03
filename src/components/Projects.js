import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Complete full-stack e-commerce solution with payment integration",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#"
    },
    {
      title: "Portfolio Website",
      description: "Modern portfolio website with smooth animations and responsive design",
      tech: ["React", "CSS3", "Framer Motion"],
      link: "#"
    },
    {
      title: "Task Management App",
      description: "Productivity app for team collaboration with real-time updates",
      tech: ["Vue.js", "Express", "PostgreSQL"],
      link: "#"
    },
    {
      title: "Weather Dashboard",
      description: "Real-time weather tracking application with interactive maps",
      tech: ["JavaScript", "API", "Tailwind CSS"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, techIndex) => (
                  <span className="tech-tag" key={techIndex}>{tech}</span>
                ))}
              </div>
              <a href={project.link} className="project-link">View Project →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;