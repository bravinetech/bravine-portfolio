import React, { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';
import DownloadCV from './DownloadCV';

const Navbar = () => {
  const [isActive, setIsActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsActive(!isActive);
  };

  const closeMenu = () => {
    setIsActive(false);
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="logo-wrapper" onClick={toggleDropdown}>
          <div className="logo">BO</div>
          {showDropdown && (
            <div className="dropdown-menu">
              <div className="dropdown-item">
                <span className="dropdown-icon">👨‍💻</span>
                <div className="dropdown-info">
                  <strong>Bravine Ochieng</strong>
                  <small>Full Stack Developer</small>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <ul className={`nav-menu ${isActive ? 'active' : ''}`}>
          <li><a href="#home" className="nav-link" onClick={closeMenu}>Home</a></li>
          <li><a href="#about" className="nav-link" onClick={closeMenu}>About</a></li>
          <li><a href="#skills" className="nav-link" onClick={closeMenu}>Skills</a></li>
          <li><a href="#projects" className="nav-link" onClick={closeMenu}>Projects</a></li>
          <li><a href="#blog" className="nav-link" onClick={closeMenu}>Blog</a></li> 
          <li><a href="#contact" className="nav-link" onClick={closeMenu}>Contact</a></li>
          <li className="nav-buttons">
            <ThemeToggle />
            <DownloadCV />
          </li>
        </ul>

        <div className={`hamburger ${isActive ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;