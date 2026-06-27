import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "AI Personalized Learning System",
      description: "Designed and developed an AI-powered learning platform that personalizes educational content and quizzes based on each student's learning progress, improving engagement and performance.",
      tech: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript"],
      link: "#"
    },
    {
      title: "School Management Website",
      description: "Built a responsive school website for Kerugoya Municipality Boarding School featuring admissions, academics, revision papers, past papers, and contact information.",
      tech: ["React", "Tailwind CSS", "JavaScript"],
      link: "#"
    },
    {
      title: "Bus Booking System",
      description: "Developed a web-based bus booking platform that enables users to search routes, book seats, and manage reservations through an intuitive interface.",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "#"
    },
    {
      title: "Fingerprint Authentication System",
      description: "Created a secure biometric login application using C# and .NET that authenticates users through fingerprint recognition for enhanced system security.",
      tech: ["C#", ".NET Framework"],
      link: "#"
    },
    {
      title: "WhatsApp Automation Bot",
      description: "Developed a WhatsApp bot capable of automating responses and executing custom commands, streamlining communication and repetitive tasks.",
      tech: ["Node.js", "JavaScript", "WhatsApp API"],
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
              <a href={project.link} className="project-link">View Details →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
