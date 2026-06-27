import React, { useState, useEffect } from 'react';
import { FiMail, FiEye, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { MdOutlineComputer } from 'react-icons/md';

const Hero = () => {
  const [displayName, setDisplayName] = useState('');
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const fullName = "Bravine Ochieng";
  const typingSpeed = 150;
  const deletingSpeed = 100;
  const pauseTime = 2000;

  useEffect(() => {
    let timeout;
    
    if (!isDeleting && index <= fullName.length) {
      // Typing
      timeout = setTimeout(() => {
        setDisplayName(fullName.substring(0, index + 1));
        setIndex(index + 1);
      }, typingSpeed);
    } else if (!isDeleting && index > fullName.length) {
      // Pause before deleting
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseTime);
    } else if (isDeleting && index > 0) {
      // Deleting
      timeout = setTimeout(() => {
        setDisplayName(fullName.substring(0, index - 1));
        setIndex(index - 1);
      }, deletingSpeed);
    } else if (isDeleting && index === 0) {
      // Start over
      setIsDeleting(false);
    }
    
    return () => clearTimeout(timeout);
  }, [index, isDeleting, fullName]);

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title fade-in">
            Hi, I'm <br />
            <span className="typing-text">{displayName}</span>
            <span className="cursor">|</span>
          </h1>
          <p className="hero-subtitle fade-in">Full Stack Developer & Creative Thinker</p>
          <p className="hero-description fade-in">
            Passionate about building beautiful, functional web applications that make a difference.
            I love turning ideas into reality through clean code and thoughtful design.
          </p>
          
          <div className="hero-buttons fade-in">
            <a href="#contact" className="btn btn-primary">
              <FiMail className="btn-icon" />
              Get In Touch
            </a>
            <a href="#projects" className="btn btn-secondary">
              <FiEye className="btn-icon" />
              View My Work
            </a>
          </div>
          
          <div className="hero-social fade-in">
            <a href="https://github.com/bravinetech" className="social-link" target="_blank" rel="noopener noreferrer">
              <FiGithub className="social-icon" />
              GitHub
            </a>
            <a href="https://linkedin.com/in/bravine-ochieng" className="social-link" target="_blank" rel="noopener noreferrer">
              <FiLinkedin className="social-icon" />
              LinkedIn
            </a>
            <a href="https://x.com/bravineo239" className="social-link" target="_blank" rel="noopener noreferrer">
              <FiTwitter className="social-icon" />
              Twitter
            </a>
            <a href="mailto:vinicious40@gmail.com" className="social-link">
              <FiMail className="social-icon" />
              Email
            </a>
          </div>
        </div>
        
        <div className="hero-image fade-in">
          <div className="profile-card">
            <div className="profile-image">
              <MdOutlineComputer size={60} />
            </div>
            <div>
              <h3 style={{ marginBottom: '0.5rem' }}>Bravine Ochieng</h3>
              <p>IT Assistant & Software Developer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;