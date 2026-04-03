import React from 'react';

const Skills = () => {
  const frontendSkills = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vue.js', 'Tailwind CSS'];
  const backendSkills = ['Node.js', 'Python', 'MongoDB', 'PostgreSQL', 'Docker', 'REST APIs'];
  const toolsSkills = ['Git', 'Figma', 'AWS', 'Responsive Design', 'UI/UX Design', 'Performance'];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        
        <div className="skills-grid">
          <div className="skill-category fade-in">
            <h3 className="skill-category-title">Frontend Development</h3>
            <div className="skill-items">
              {frontendSkills.map((skill, index) => (
                <div className="skill-item" key={index}>
                  <span>⚡</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="skill-category fade-in">
            <h3 className="skill-category-title">Backend Development</h3>
            <div className="skill-items">
              {backendSkills.map((skill, index) => (
                <div className="skill-item" key={index}>
                  <span>⚡</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="skill-category fade-in">
            <h3 className="skill-category-title">Tools & Others</h3>
            <div className="skill-items">
              {toolsSkills.map((skill, index) => (
                <div className="skill-item" key={index}>
                  <span>⚡</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;  // <-- MUST be this exact line