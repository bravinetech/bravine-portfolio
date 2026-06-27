import React from 'react';

const Skills = () => {
  const frontendSkills = ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS'];
  const backendSkills = ['Python (Flask)', 'C#', '.NET', 'Java', 'Node.js (basic)', 'MySQL', 'SQL'];
  const networkingSkills = [
    'Windows Server',
    'Linux',
    'Cisco Packet Tracer',
    'Computer Hardware & Maintenance',
    'Network Troubleshooting',
    'Printer Configuration'
  ];
  const securityToolsSkills = [
    'Network Security Fundamentals',
    'Secure Authentication',
    'System Hardening (basic)',
    'Cybersecurity Fundamentals',
    'Git / GitHub',
    'VS Code / Visual Studio',
    'Vite',
    'EmailJS'
  ];
  const learningSkills = [
    'Artificial Intelligence (AI)',
    'Cloud Computing',
    'Advanced Cybersecurity',
    'Machine Learning'
  ];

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
                  <span>🎨</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="skill-category fade-in">
            <h3 className="skill-category-title">Backend & Database</h3>
            <div className="skill-items">
              {backendSkills.map((skill, index) => (
                <div className="skill-item" key={index}>
                  <span>⚙️</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="skill-category fade-in">
            <h3 className="skill-category-title">Networking & IT Support</h3>
            <div className="skill-items">
              {networkingSkills.map((skill, index) => (
                <div className="skill-item" key={index}>
                  <span>🌐</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="skill-category fade-in">
            <h3 className="skill-category-title">Cybersecurity & Tools</h3>
            <div className="skill-items">
              {securityToolsSkills.map((skill, index) => (
                <div className="skill-item" key={index}>
                  <span>🛡️</span>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="skill-category fade-in">
            <h3 className="skill-category-title">Currently Learning</h3>
            <div className="skill-items">
              {learningSkills.map((skill, index) => (
                <div className="skill-item" key={index}>
                  <span>🧠</span>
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

export default Skills;
