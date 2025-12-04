// src/components/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

// Placeholder icons (using text for simplicity, in a real React app we'd use lucide-react or similar)
const LocationIcon = () => <span>📍</span>; 
const PhoneIcon = () => <span>📞</span>;
const EmailIcon = () => <span>📧</span>;

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        
        {/* Column 1: Brand and Mission */}
        <div className="footer-section footer-brand">
          <Link to="/" className="footer-logo">
            Lost & Found
          </Link>
          <p className="footer-mission">
            Connecting lost items with their owners efficiently and compassionately. Helping rebuild trust, one return at a time.
          </p>
          <div className="footer-social">
            {/* Using emojis/text for social links */}
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="LinkedIn">🔗</a>
            <a href="#" aria-label="Instagram">📸</a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/how-it-works">How It Works</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3: Legal/Resources */}
        <div className="footer-section">
          <h4>Support & Legal</h4>
          <ul className="footer-links">
            <li><Link to="/report-lost">Report Lost</Link></li>
            <li><Link to="/report-found">Report Found</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms-of-service">Terms of Service</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact Information */}
        <div className="footer-section">
          <h4>Reach Us</h4>
          <div className="footer-contact-item">
            <LocationIcon />
            <p>Baneshwor, Kathmandu, Nepal</p>
          </div>
          <div className="footer-contact-item">
            <PhoneIcon />
            <p><a href="tel:+977980112233">+977980112233</a></p>
          </div>
          <div className="footer-contact-item">
            <EmailIcon />
            <p><a href="mailto:support@lostnfound.com">support@lostnfound.com</a></p>
          </div>
        </div>
        
      </div>

      {/* Footer Bottom: Copyright */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Lost & Found Finder. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;