import React from "react";
import "../css/style.css";
import Prism from './Prism'; // Make sure this path is correct

const Hero = () => {
  return (
    <section className="hero" id="home">
      {/* Prism background */}
      <Prism 
        height={3.5} 
        baseWidth={3.5} 
        animationType="3drotate" 
        glow={1} 
        scale={2.6} 
      />

      {/* Hero content */}
      <div className="scroll-indicator">
  <div className="mouse"></div>
  <span>Scroll Down</span>
</div>
      <div className="hero-content">
        <div className="hero-badge">
          <i className="fas fa-map-marker-alt"></i>
          <span>Helsinki, Finland</span>
        </div>
        <h1 className="hero-title">
          <span className="greeting">Hi, I'm</span>
          <span className="name">Mouadh Dhif</span>
        </h1>
        <h2 className="hero-subtitle">UX/UI Designer & Digital Security Specialist</h2>
        <p className="hero-tagline">Creating user-centric solutions with a security-first mindset</p>
        <div className="hero-cta">
          <a href="#experience" className="btn btn-primary">
            <span>View My Work</span>
            <i className="fas fa-arrow-right"></i>
          </a>
          <a href="#contact" className="btn btn-outline">
            <span>Contact Me</span>
            <i className="fas fa-envelope"></i>
          </a>
        </div>
        <div className="hero-social">
          <a href="https://linkedin.com/in/dhif-mouadh-07a75a104" target="_blank" aria-label="LinkedIn" rel="noopener noreferrer">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a href="mailto:Dhif_mouadh@hotmail.fr" aria-label="Email">
            <i className="fas fa-envelope"></i>
          </a>
          <a href="tel:+358449703149" aria-label="Phone">
            <i className="fas fa-phone"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
