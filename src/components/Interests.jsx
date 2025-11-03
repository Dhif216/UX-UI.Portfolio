import React from 'react';
import '../css/style.css'; // Optional, for styling

const interestsData = [
  {
    icon: 'fas fa-cube',
    title: '3D Printing',
    description: 'Active member in online communities, exploring new techniques and pushing the boundaries of additive manufacturing.'
  },
  {
    icon: 'fas fa-car',
    title: 'Cars & Motorcycles',
    description: 'Enthusiast and regular participant in auto shows, staying connected with the automotive community.'
  },
  {
    icon: 'fas fa-fish',
    title: 'Fishing',
    description: 'Enjoys exploring new techniques and relaxing by the water, finding peace and inspiration in nature.'
  },
  {
    icon: 'fas fa-users',
    title: 'Social Events',
    description: 'Organizing events with friends and family, building meaningful connections and creating memorable experiences.'
  },
];

const Interests = () => {
  return (
    <section className="interests" id="interests">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Beyond Work</span>
          <h2 className="section-title">Interests & Hobbies</h2>
        </div>
        <div className="interests-grid">
          {interestsData.map((interest, index) => (
            <div className="interest-card" key={index}>
              <div className="interest-icon">
                <i className={interest.icon}></i>
              </div>
              <h3>{interest.title}</h3>
              <p>{interest.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interests;
