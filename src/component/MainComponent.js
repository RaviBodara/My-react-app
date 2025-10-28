import React from 'react';

const MainContent = () => {
  return (
    <main className="main-content">
      <div className="container">
        <section className="intro-section">
          <h2>About Us</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod 
            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim 
            veniam, quis nostrud exercitation ullamco laboris.
          </p>
        </section>

        <section className="features-section">
          <h2>Our Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Feature One</h3>
              <p>Description of the first amazing feature.</p>
            </div>
            <div className="feature-card">
              <h3>Feature Two</h3>
              <p>Description of the second fantastic feature.</p>
            </div>
            <div className="feature-card">
              <h3>Feature Three</h3>
              <p>Description of the third incredible feature.</p>
            </div>
          </div>
        </section>

        <section className="contact-section">
          <h2>Contact Information</h2>
          <div className="contact-info">
            <p><strong>Email:</strong> contact@example.com</p>
            <p><strong>Phone:</strong> +1 (555) 123-4567</p>
            <p><strong>Address:</strong> 123 Main Street, City, Country</p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default MainContent;