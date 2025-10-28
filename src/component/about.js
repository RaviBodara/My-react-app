import React from 'react';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Get to know me better</p>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <h3>Curious & Passionate Developer</h3>
            <p>
              I'm a full-stack developer with over 3 years of experience 
              creating digital solutions. I love turning complex problems 
              into simple, beautiful designs.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new technologies, 
              contributing to open-source projects, or enjoying a good cup of coffee 
              while brainstorming my next big idea.
            </p>
            
            <div className="about-highlights">
              <div className="highlight-item">
                <span className="highlight-icon">🚀</span>
                <div>
                  <h4>Fast Learner</h4>
                  <p>Quick to adapt to new technologies and frameworks</p>
                </div>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">💡</span>
                <div>
                  <h4>Problem Solver</h4>
                  <p>Enjoy tackling challenges and finding innovative solutions</p>
                </div>
              </div>
              <div className="highlight-item">
                <span className="highlight-icon">🤝</span>
                <div>
                  <h4>Team Player</h4>
                  <p>Great at collaborating and communicating with teams</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-visual">
            <div className="experience-card">
              <div className="exp-year">
                <span className="year">3+</span>
                <span className="label">Years Experience</span>
              </div>
              <div className="exp-details">
                <div className="exp-item">
                  <span className="exp-role">Frontend Developer</span>
                  <span className="exp-company">Tech Solutions Inc.</span>
                  <span className="exp-duration">2022 - Present</span>
                </div>
                <div className="exp-item">
                  <span className="exp-role">Web Developer</span>
                  <span className="exp-company">Digital Agency</span>
                  <span className="exp-duration">2021 - 2022</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;