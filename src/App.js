import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import PageLoader from './components/PageLoader';  // Add this import
import './App.css';

// Floating WhatsApp Button Component
const FloatingWhatsApp = () => {
  const phoneNumber = '254796170980';
  const whatsappLink = `https://wa.me/${phoneNumber}`;
  
  return (
    <a 
      href={whatsappLink}
      className="floating-wa"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="wa-icon">💬</span>
      <span className="wa-text">Chat on WhatsApp</span>
    </a>
  );
};

function App() {
  const [loading, setLoading] = useState(true);

  // Smooth scroll for anchor links
  useEffect(() => {
    const handleSmoothScroll = (e) => {
      if (e.target.hash && e.target.hash.startsWith('#') && document.querySelector(e.target.hash)) {
        e.preventDefault();
        const targetSection = document.querySelector(e.target.hash);
        const offsetTop = targetSection.offsetTop - 80;
        
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    };

    document.addEventListener('click', handleSmoothScroll);
    
    // Hide loader after everything is loaded
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => {
      document.removeEventListener('click', handleSmoothScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <PageLoader />
      {!loading && (
        <div className="App">
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Blog />
          <Contact />
          <Footer />
          <FloatingWhatsApp />
          <BackToTop />
        </div>
      )}
    </>
  );
}

export default App;