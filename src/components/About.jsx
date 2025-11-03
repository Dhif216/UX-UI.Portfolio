import React from "react";
import "../css/style.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Get to know me</span>
          <h2 className="section-title">About Me</h2>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p className="lead">Certified UX/UI Designer with extensive experience in digital security and IT support. Specialized in UX/UI processes, risk assessment, and software troubleshooting.</p>
            <p>I'm a multilingual professional with a keen attention to detail and a passion for creating user-centric solutions. My unique background combines UX/UI design expertise with digital security knowledge, allowing me to create designs that are not only beautiful and intuitive but also secure and reliable.</p>
            <p>My approach to design is rooted in understanding user needs while maintaining the highest standards of security and functionality. I leverage technology to support innovation and problem-solving, ensuring that every project I work on delivers exceptional value.</p>
            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <div className="highlight-content">
                  <h4>Security-First Design</h4>
                  <p>Combining UX/UI excellence with digital security expertise</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">
                  <i className="fas fa-globe"></i>
                </div>
                <div className="highlight-content">
                  <h4>Multilingual Professional</h4>
                  <p>Fluent in Arabic, English, French, and Finnish</p>
                </div>
              </div>
              <div className="highlight-item">
                <div className="highlight-icon">
                  <i className="fas fa-users"></i>
                </div>
                <div className="highlight-content">
                  <h4>User-Centric Approach</h4>
                  <p>Focused on creating solutions that truly serve users</p>
                </div>
              </div>
            </div>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-number">4+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">4</div>
              <div className="stat-label">Languages</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">3</div>
              <div className="stat-label">Countries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
