import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {currentYear} My React App. All rights reserved.</p>
        <p>Built with React and deployed on Vercel</p>
      </div>
    </footer>
  );
};

export default Footer;