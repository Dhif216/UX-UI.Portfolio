import React, { useState } from "react";
import "../css/style.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(prev => !prev);
  const closeMenu = () => setMenuOpen(false); // Function to close on link click

  return (
    <nav className="navbar" id="navbar">
      <div className="container">
        <div className="nav-brand">
          <span className="logo">MD</span>
          <span className="brand-text">Mouadh Dhif</span>
        </div>

        {/* The Hamburger Button - uses the .nav-toggle class */}
        <button
          className="nav-toggle"
          id="navToggle"
          onClick={toggleMenu} // Toggles menuOpen state
        >
          {/* CRITICAL: 'open' class on SPANs for the X animation */}
          <span className={menuOpen ? "open" : ""}></span> 
          <span className={menuOpen ? "open" : ""}></span>
          <span className={menuOpen ? "open" : ""}></span>
        </button>

        {/* The Navigation Menu - uses the .nav-menu class */}
        <ul className={`nav-menu ${menuOpen ? "active" : ""}`} id="navMenu">
          {/* CRITICAL: 'active' class on UL for the slide-in/visibility fix */}
          <li><a href="#home" className="nav-link" onClick={closeMenu}>Home</a></li>
          <li><a href="#about" className="nav-link" onClick={closeMenu}>About</a></li>
          <li><a href="#projects" className="nav-link projects-btn" onClick={closeMenu}>Projects</a></li>
          <li><a href="#skills" className="nav-link" onClick={closeMenu}>Skills</a></li>
          <li><a href="#experience" className="nav-link" onClick={closeMenu}>Experience</a></li>
          <li><a href="#education" className="nav-link" onClick={closeMenu}>Education</a></li>
          <li><a href="#interests" className="nav-link" onClick={closeMenu}>Interests</a></li>
          <li><a href="#contact" className="nav-link contact-btn" onClick={closeMenu}>Contact</a></li>
          
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;