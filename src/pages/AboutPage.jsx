// src/pages/AboutPage.jsx

import React from 'react';
import './AboutPage.css';

function AboutPage() {
  return (
    <div className="about-container">
      
      {/* Hero / Header Section */}
      <div className="about-hero">
        <div className="about-hero-content">
          <h1>About LostNFound</h1>
          <p>Reuniting people with their belongings, one item at a time.</p>
        </div>
      </div>

      <div className="about-content-wrapper">
        
        {/* Mission Section */}
        <section className="about-card mission-section">
          <div className="card-icon">🚀</div>
          <h2>Our Mission</h2>
          <p>
            We believe that what's lost can be found. Our mission is to provide a 
            simple, centralized, and community-driven platform to help reunite 
            people with their lost items. We aim to turn the frustration of losing 
            something into a hopeful experience of recovery.
          </p>
        </section>

        {/* What We Do Section */}
        <section className="about-card what-we-do-section">
          <div className="card-icon">💡</div>
          <h2>What We Do</h2>
          <p>
            LostNFound is a public database where anyone can post an item they've
            lost or an item they've found. Our smart matching system connects 
            categories, locations, and descriptions, helping to connect the 
            finder with the owner in a safe and secure way.
          </p>
        </section>

        {/* How It Works (Mini Version) */}
        <section className="about-steps-section">
          <h2>How It Works</h2>
          <div className="about-steps-grid">
            <div className="mini-step">
              <div className="mini-step-number">1</div>
              <h3>Report</h3>
              <p>Fill out a simple form with details.</p>
            </div>
            <div className="mini-step">
              <div className="mini-step-number">2</div>
              <h3>Match</h3>
              <p>Our system helps connect you.</p>
            </div>
            <div className="mini-step">
              <div className="mini-step-number">3</div>
              <h3>Connect</h3>
              <p>Securely arrange a handoff.</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

export default AboutPage;