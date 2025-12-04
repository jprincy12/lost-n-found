// src/pages/HomePage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css'; 
import ItemCard from '../components/ItemCard.jsx';

// --- 1. IMPORT YOUR IMAGES HERE ---
// Note: We use the exact filenames you provided.
import brownWalletImg from '../assets/Brown Leather wallet.jpeg';
import iphone12Img from '../assets/iphone 12.jpg';
import carKeysImg from '../assets/car keys.png';

const dummyItems = [
  {
    id: 1,
    title: 'iPhone 12 Pro',
    description: 'Found near the main library entrance. Has a black case.',
    // --- 2. USING THE IMPORTED IPHONE IMAGE ---
    imageUrl: iphone12Img,
  },
  {
    id: 2,
    title: 'Car Keys',
    description: 'Set of Honda keys found on a park bench.',
    // --- 3. USING THE IMPORTED CAR KEYS IMAGE ---
    imageUrl: carKeysImg, 
  },
  {
    id: 3,
    title: 'Brown Leather Wallet',
    description: 'Leather wallet containing IDs, found in the cafeteria.',
    // --- 4. USING THE IMPORTED WALLET IMAGE ---
    imageUrl: brownWalletImg,
  },
];

function HomePage() {
  return (
    <div className="homepage-container">
      
      {/* Hero Section with Aurora Background */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Lost Something?<br/> Let's Find It Together.</h1>
          <p className="hero-subtitle">
            The community-driven platform to report lost items and reunite with found treasures.
          </p>
          
          <div className="hero-buttons">
            <Link to="/report-lost" className="hero-btn primary-btn">
              I Lost Something
            </Link>
            <Link to="/report-found" className="hero-btn secondary-btn">
              I Found Something
            </Link>
          </div>

          <div className="search-container">
            <div className="search-box">
              <input type="text" placeholder="Search for keys, phone, wallet..." />
              <button className="search-btn">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Stats Banner */}
      <section className="stats-banner">
        <div className="stat-item">
          <h3>2k+</h3>
          <p>Items Reported</p>
        </div>
        <div className="stat-item">
          <h3>1.5k</h3>
          <p>Items Returned</p>
        </div>
        <div className="stat-item">
          <h3>500+</h3>
          <p>Community Users</p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="main-content-with-sidebar">
        
        {/* Content Area */}
        <div className="content-area">
          
          {/* Recently Found Items Grid */}
          <section className="recent-items-section">
            <div className="section-header">
              <h2>Recently Found Items</h2>
              <Link to="/dashboard" className="view-all-link">View All &rarr;</Link>
            </div>
            <div className="items-grid">
              {dummyItems.map((item) => (
                <ItemCard 
                  key={item.id}
                  title={item.title}
                  description={item.description}
                  imageUrl={item.imageUrl}
                />
              ))}
            </div>
          </section>

          {/* How It Works Section */}
          <section className="how-it-works-wrapper">
            <h2 className="section-title">How It Works</h2>
            <div className="steps-container">
              
              <div className="step-card">
                <div className="step-icon">1</div>
                <h3>Report</h3>
                <p>File a report for a lost or found item. Add photos and details to help identify it.</p>
              </div>

              {/* Note: Arrows might be hidden on mobile via CSS */}
              <div className="step-arrow">➝</div>

              <div className="step-card">
                <div className="step-icon">2</div>
                <h3>Match</h3>
                <p>Browse the database or let our smart matching system notify you of potential matches.</p>
              </div>

              <div className="step-arrow">➝</div>

              <div className="step-card">
                <div className="step-icon">3</div>
                <h3>Connect</h3>
                <p>Securely contact the finder or owner and arrange a safe meeting to return the item.</p>
              </div>

            </div>
          </section>

        </div>
      </div>

    </div>
  );
}

export default HomePage;