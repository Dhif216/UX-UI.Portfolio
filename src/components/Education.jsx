import React from 'react';
import '../css/style.css'; // Optional

const educationData = [
  {
    badge: 'Latest',
    degree: 'Diploma in UX/UI Design',
    school: 'Software Development Academy',
    location: 'Tallinn, Estonia',
    date: 'April 2024 - October 2024',
    description: 'Comprehensive program covering UX research, wireframing, prototyping, and usability testing.'
  },
  {
    degree: "Bachelor's in Hotel Management",
    school: 'Belarigia Sousse',
    location: 'Tunisia',
    date: '2012'
  },
  {
    degree: 'Information Technology Certificate',
    school: 'STDA Sousse',
    location: 'Tunisia',
    date: '2011'
  },
  {
    degree: 'Information Technology Certificate',
    school: 'STDA Sousse',
    location: 'Tunisia',
    date: '2009'
  },
  {
    degree: 'High School Diploma',
    school: 'Lycée Garçon Tunis',
    location: 'Tunisia',
    date: '2007'
  },
];

const Education = () => {
  return (
    <section className="education" id="education">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Academic Background</span>
          <h2 className="section-title">Education</h2>
        </div>
        <div className="education-grid">
          {educationData.map((edu, index) => (
            <div className={`education-card ${edu.badge ? 'featured' : ''}`} key={index}>
              <div className="education-icon">
                <i className={`fas ${edu.badge ? 'fa-graduation-cap' : 'fa-university'}`}></i>
              </div>
              {edu.badge && <div className="education-badge">{edu.badge}</div>}
              <h3 className="education-degree">{edu.degree}</h3>
              <h4 className="education-school">{edu.school}</h4>
              <p className="education-location">{edu.location}</p>
              <p className="education-date">{edu.date}</p>
              {edu.description && <p className="education-description">{edu.description}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
