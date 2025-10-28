import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-text">
            <h3>John Doe</h3>
            <p>Full Stack Developer creating amazing digital experiences</p>
          </div>
          
          <div className="footer-links">
            <button 
              onClick={() => scrollToSection('home')}
              aria-label="Scroll to Home section"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              aria-label="Scroll to About section"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              aria-label="Scroll to Projects section"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              aria-label="Scroll to Contact section"
            >
              Contact
            </button>
          </div>
          
          <button 
            className="back-to-top" 
            onClick={scrollToTop}
            aria-label="Scroll to top"
          >
            ↑
          </button>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} John Doe. All rights reserved.</p>
          <p>Built with React and deployed on Vercel</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;