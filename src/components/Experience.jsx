import React from 'react';
import '../css/style.css'; // Optional

const experienceData = [
  {
    date: 'October 2024 - Present',
    title: 'Logistics Coordinator',
    company: 'Sol henkilöstöpalvelut, Finland / 1 debuty of Health and Safety Representative',
    description: [
      'Coordinating warehouse management and logistics operations',
      'Monitoring and optimizing inventory to improve efficiency',
      'Ensuring communication between warehouse staff and delivery teams',
      'Processing logistics documentation and entering data into the system',
      'Developing workflow and improving efficiency in collaboration with the team'
    ],
    tags: ['Logistics', 'Workflow Optimization', 'Team Coordination']
  },
  {
    date: 'March 2022 - December 2023',
    title: 'Digital Security Specialist',
    company: 'Thales Oy, Finland',
    description: [
      'Assessing information security risks and identifying system vulnerabilities',
      'Designing and implementing security solutions, such as encryption and access control',
      'Monitoring security logs and identifying threats',
      'Responding to security incidents and conducting forensic investigations',
      'Developing security policies and monitoring compliance'
    ],
    tags: ['Security', 'Risk Assessment', 'Encryption', 'Threat Analysis']
  },
  {
    date: 'May 2010 - 2012',
    title: 'IT Support Specialist',
    company: 'Sigma Conseil, Tunisia',
    description: [
      'Providing software support to customers via phone and email',
      'Resolving software installation, configuration, and connectivity issues',
      'Delivering excellent customer service and technical solutions'
    ],
    tags: ['IT Support', 'Troubleshooting', 'Customer Service']
  },
  {
    date: 'June 2008 - 2010',
    title: 'Receptionist',
    company: 'Hexabyte, Tunisia',
    description: [
      'Receiving and assisting visitors with inquiries',
      'Managing appointments and maintaining information systems',
      'Providing excellent customer service and improving customer satisfaction'
    ],
    tags: ['Customer Service', 'Communication']
  }
];

const Experience = () => {
  return (
    <section className="experience" id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-label">My Journey</span>
          <h2 className="section-title">Professional Experience</h2>
        </div>
        <div className="timeline">
          {experienceData.map((exp, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-date">{exp.date}</div>
                <h3 className="timeline-title">{exp.title}</h3>
                <h4 className="timeline-company">{exp.company}</h4>
                <ul className="timeline-description">
                  {exp.description.map((desc, i) => <li key={i}>{desc}</li>)}
                </ul>
                <div className="timeline-tags">
                  {exp.tags.map((tag, i) => <span className="tag" key={i}>{tag}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
