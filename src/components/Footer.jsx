import React from 'react';
import '../css/style.css'; // Optional

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo-large">MD</div>
            <p>Creating user-centric solutions with a security-first mindset</p>
          </div>
          <div className="footer-social">
            <a href="https://linkedin.com/in/dhif-mouadh-07a75a104" target="_blank" rel="noreferrer" aria-label="LinkedIn">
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
        <div className="footer-bottom">
          <p>&copy; 2024 Mouadh Dhif. All rights reserved.</p>
          <p>Designed & Developed with <i className="fas fa-heart"></i> in Helsinki</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
