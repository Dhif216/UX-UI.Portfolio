import React from "react";
import "../css/style.css";

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-label">What I bring to the table</span>
          <h2 className="section-title">Skills & Expertise</h2>
        </div>
        <div className="skills-grid">

          {/* UX/UI Design */}
          <div className="skill-category">
            <div className="skill-header">
              <div className="skill-icon">
                <i className="fas fa-palette"></i>
              </div>
              <h3>UX/UI Design</h3>
            </div>
            <div className="skill-list">
              <span className="skill-tag">User Research</span>
              <span className="skill-tag">Wireframing</span>
              <span className="skill-tag">Prototyping</span>
              <span className="skill-tag">Usability Testing</span>
              <span className="skill-tag">Figma</span>
              <span className="skill-tag">User Flows</span>
              <span className="skill-tag">Information Architecture</span>
              <span className="skill-tag">Visual Design</span>
            </div>
          </div>

          {/* Digital Security */}
          <div className="skill-category">
            <div className="skill-header">
              <div className="skill-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Digital Security</h3>
            </div>
            <div className="skill-list">
              <span className="skill-tag">Risk Management</span>
              <span className="skill-tag">Encryption</span>
              <span className="skill-tag">Access Control</span>
              <span className="skill-tag">Threat Analysis</span>
              <span className="skill-tag">Vulnerability Assessment</span>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="skill-category">
            <div className="skill-header">
              <div className="skill-icon">
                <i className="fas fa-code"></i>
              </div>
              <h3>Technical Skills</h3>
            </div>
            <div className="skill-list">
              <span className="skill-tag">IT Troubleshooting</span>
              <span className="skill-tag">System Configuration</span>
              <span className="skill-tag">HTML/CSS Basics</span>
              <span className="skill-tag">Inventory Management</span>
              <span className="skill-tag">Data Entry</span>
              <span className="skill-tag">Workflow Optimization</span>
            </div>
          </div>

          {/* Soft Skills */}
          <div className="skill-category">
            <div className="skill-header">
              <div className="skill-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <h3>Soft Skills</h3>
            </div>
            <div className="skill-list">
              <span className="skill-tag">Communication</span>
              <span className="skill-tag">Teamwork</span>
              <span className="skill-tag">Problem Solving</span>
              <span className="skill-tag">Attention to Detail</span>
              <span className="skill-tag">User-Centric Thinking</span>
              <span className="skill-tag">Time Management</span>
            </div>
          </div>

          {/* Languages */}
          <div className="skill-category">
            <div className="skill-header">
              <div className="skill-icon">
                <i className="fas fa-language"></i>
              </div>
              <h3>Languages</h3>
            </div>
            <div className="skill-list">
              <span className="skill-tag">Arabic <small>(Native)</small></span>
              <span className="skill-tag">English <small>(Fluent)</small></span>
              <span className="skill-tag">French <small>(Fluent)</small></span>
              <span className="skill-tag">Finnish <small>(Intermediate)</small></span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
