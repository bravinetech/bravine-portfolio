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
        experience: Math.min(Math.floor(4 * progress), 4),
        projects: Math.min(Math.floor(50 * progress), 50),
        clients: Math.min(Math.floor(30 * progress), 30),
        technologies: Math.min(Math.floor(20 * progress), 20)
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
                I'm a passionate full stack developer with a keen eye for design and a love 
                for creating seamless user experiences.
              </p>
              <p>
                My journey in web development started with curiosity and has evolved into a career 
                dedicated to building innovative digital solutions.
              </p>
              <p>
                I specialize in modern web technologies and enjoy working on projects that 
                challenge me to learn and grow. Whether it's developing responsive front- 
                end interfaces or building robust back-end systems, I approach every project 
                with enthusiasm and attention to detail.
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