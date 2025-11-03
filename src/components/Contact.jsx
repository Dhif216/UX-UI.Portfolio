import React, { useState } from 'react';
import '../css/style.css'; // Optional, for styling

const contactInfo = [
  {
    icon: 'fas fa-envelope',
    title: 'Email',
    content: <a href="mailto:Dhif_mouadh@hotmail.fr">Dhif_mouadh@hotmail.fr</a>
  },
  {
    icon: 'fas fa-phone',
    title: 'Phone',
    content: <a href="tel:+358449703149">+358 449 703 149</a>
  },
  {
    icon: 'fas fa-map-marker-alt',
    title: 'Location',
    content: <p>Kustinpolku 7 C 78<br />Helsinki, Finland</p>
  },
  {
    icon: 'fab fa-linkedin-in',
    title: 'LinkedIn',
    content: <a href="https://linkedin.com/in/dhif-mouadh-07a75a104" target="_blank" rel="noopener noreferrer">Connect with me</a>
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formMessage, setFormMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder for actual form submission
    setFormMessage('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Let's Connect</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-description">Have a project in mind or want to discuss opportunities? I'd love to hear from you!</p>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            {contactInfo.map((item, index) => (
              <div className="contact-item" key={index}>
                <div className="contact-item-icon">
                  <i className={item.icon}></i>
                </div>
                <div className="contact-item-content">
                  <h4>{item.title}</h4>
                  {item.content}
                </div>
              </div>
            ))}
          </div>

          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-block">
                <span>Send Message</span>
                <i className="fas fa-paper-plane"></i>
              </button>
            </form>
            {formMessage && <div className="form-message">{formMessage}</div>}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
