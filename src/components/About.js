import React, { useEffect, useRef, useState } from 'react';

const About = () => {
  const [counters, setCounters] = useState({
    experience: 0,
    projects: 0,
    clients: 0,
    technologies: 0
  });
  
  const sectionRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const stats = [
    { id: 1, number: 4, label: "Years Experience", icon: "💼", color: "#FF6B6B", delay: 100 },
    { id: 2, number: 50, label: "Projects Completed", icon: "🚀", color: "#4ECDC4", delay: 200 },
    { id: 3, number: 30, label: "Happy Clients", icon: "😊", color: "#FFE66D", delay: 300 },
    { id: 4, number: 20, label: "Technologies", icon: "⚡", color: "#A8E6CF", delay: 400 }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateNumbers();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateNumbers = () => {
    const duration = 2000;
    const step = 16;
    const steps = duration / step;
    let currentStep = 0;
    
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setCounters({
        experience: Math.min(Math.floor(3 * progress), 3),
        projects: Math.min(Math.floor(15 * progress), 15),
        clients: Math.min(Math.floor(10 * progress), 10),
        technologies: Math.min(Math.floor(25 * progress), 25)
      });
      
      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, step);
  };

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">
          <span className="title-icon">👨‍💻</span>
          About Me
        </h2>
        
        <div className="about-wrapper">
          <div className="about-main">
            <div className="about-text">
              <p className="highlight-text">
                I'm a passionate Information Technology professional and Bachelor of Science in Information Technology student at Kirinyaga University.
              </p>
              <p>
                I am dedicated to building innovative software solutions, providing reliable IT support, and exploring artificial intelligence and cybersecurity. My path in IT is driven by a strong desire to solve real-world problems and optimize digital environments.
              </p>
              <p>
                I specialize in transforming ideas into innovative, secure, and user-focused digital experiences. Whether creating full-stack web applications, configuring network infrastructure, or implementing secure biometric systems, I combine technical precision with cybersecurity awareness to build systems that are both powerful and safe.
              </p>
            </div>
            
            <div className="stats-grid">
              {stats.map((stat) => (
                <div 
                  className="stat-card" 
                  key={stat.id}
                  style={{ animationDelay: `${stat.delay}ms` }}
                >
                  <div className="stat-icon" style={{ background: `${stat.color}20` }}>
                    <span>{stat.icon}</span>
                  </div>
                  <div className="stat-number" style={{ color: stat.color }}>
                    {stat.id === 1 && counters.experience}
                    {stat.id === 2 && counters.projects}
                    {stat.id === 3 && counters.clients}
                    {stat.id === 4 && counters.technologies}
                    {stat.suffix}+
                  </div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-progress">
                    <div 
                      className="stat-progress-bar" 
                      style={{ 
                        width: `${(counters[stat.id === 1 ? 'experience' : stat.id === 2 ? 'projects' : stat.id === 3 ? 'clients' : 'technologies'] / stat.number) * 100}%`,
                        background: stat.color
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="about-card-modern">
            <div className="card-badge">✨ Core Philosophy</div>
            <div className="card-icon-large">
              <span>💎</span>
            </div>
            <h3>Clean Code Advocate</h3>
            <p>
              I believe in writing maintainable, scalable code that follows best practices 
              and industry standards. Quality code is not just about functionality—it's about 
              creating solutions that last.
            </p>
            <div className="card-tags">
              <span className="tag">Best Practices</span>
              <span className="tag">Scalable</span>
              <span className="tag">Maintainable</span>
              <span className="tag">Efficient</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;