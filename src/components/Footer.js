import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const phoneNumber = '254796170980';
  const whatsappLink = `https://wa.me/${phoneNumber}`;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Bravine Ochieng</h3>
            <p>Full Stack Developer passionate about creating amazing web experiences.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Connect</h4>
            <div className="social-links">
              <a href="https://github.com/bravinetech" target="_blank" rel="noopener noreferrer">🐙 GitHub</a>
              <a href="https://linkedin.com/in/bravine-ochieng" target="_blank" rel="noopener noreferrer">🔗 LinkedIn</a>
              <a href="https://x.com/bravineo239" target="_blank" rel="noopener noreferrer">🐦 Twitter</a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="whatsapp-footer">💬 WhatsApp</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Bravine Ochieng. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;