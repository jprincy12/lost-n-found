// src/pages/ContactPage.jsx

import React, { useState } from 'react';
import FormField from '../components/FormField.jsx'; 
import './ContactPage.css'; 

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Feedback Form Data:', formData);
    // NOTE: alert() replaced with console message, assuming a modal is not required yet.
    console.log('Form submission simulated: Thank you for your feedback!'); 
    setFormData({ name: '', email: '', subject: '', message: '' }); 
  };

  return (
    <div className="contact-container">
      
      {/* Hero Section */}
      <div className="contact-hero">
        <div className="contact-hero-content">
          <h1>Get in Touch</h1>
          <p>We'd love to hear from you. Here's how you can reach us.</p>
        </div>
      </div>

      <div className="contact-content-wrapper">
        <div className="contact-card">
          
          {/* Left Column: Contact Info (Dark/Gradient) */}
          <div className="contact-info-panel">
            <h3>Contact Information</h3>
            <p className="contact-desc">
              Fill up the form and our team will get back to you within 24 hours.
            </p>
            
            <ul className="info-list">
              <li className="info-item">
                <span className="icon">📧</span>
                <div className="details">
                  <span>Email</span>
                  <a href="mailto:support@lostnfound.com">support@lostnfound.com</a>
                </div>
              </li>
              <li className="info-item">
                <span className="icon">📞</span>
                <div className="details">
                  <span>Phone</span>
                  <a href="tel:+977980112233">+977980112233</a>
                </div>
              </li>
              <li className="info-item">
                <span className="icon">📍</span>
                <div className="details">
                  <span>Address</span>
                  <p>Baneshwor, Kathmandu, Nepal</p>
                </div>
              </li>
            </ul>

            {/* Decorative Circle */}
            <div className="decorative-circle small"></div>
            <div className="decorative-circle big"></div>
          </div>

          {/* Right Column: Feedback Form (White) */}
          <div className="contact-form-section">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <FormField
                  label="Your Name"
                  type="text"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
                <FormField
                  label="Your Email"
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              
              <FormField
                label="Subject"
                type="text"
                id="subject"
                name="subject"
                placeholder="How can we help?"
                value={formData.subject}
                onChange={handleChange}
              />
              
              <div className="form-field">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input"
                  placeholder="Tell us about your lost item or experience..."
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="contact-submit-btn">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ContactPage;