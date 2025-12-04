// src/pages/DashboardPage.jsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './DashboardPage.css';
import ItemCard from '../components/ItemCard.jsx';

// --- 1. IMPORT YOUR IMAGES HERE ---
import blackWalletImg from '../assets/Black wallet.jpeg';
import redScarfImg from '../assets/red scarf.jpeg';
import keysImg from '../assets/set of keys.jpeg';
import airpodsImg from '../assets/Airpods case.jpeg';

// FAKE DATA
const myReportedItems = [
  {
    id: 1,
    title: 'Found: Black Wallet',
    description: 'Found in the park near the fountain.',
    // --- 2. USING IMPORTED IMAGE ---
    imageUrl: blackWalletImg,
    status: 'found',
  },
  {
    id: 2,
    title: 'Lost: Red Scarf',
    description: 'Lost in the library, 3rd floor.',
    imageUrl: redScarfImg,
    status: 'lost',
  },
  {
    id: 3,
    title: 'Claimed: Set of Keys',
    description: 'Honda car keys. Claimed by owner.',
    imageUrl: keysImg,
    status: 'claimed',
  },
  {
    id: 4,
    title: 'Found: Airpods Case',
    description: 'Empty white Airpods Pro case.',
    imageUrl: airpodsImg,
    status: 'found',
  },
];

function DashboardPage() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredItems = myReportedItems.filter(item => {
    if (activeTab === 'all') return true;
    return item.status === activeTab;
  });

  return (
    <div className="dashboard-container">
      
      {/* Modern Gradient Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Welcome Back, User 👋</h1>
          <p>Manage your reports and help the community.</p>
        </div>
        <div className="header-actions">
          <Link to="/report-lost" className="dash-btn dash-primary">
            + Report Lost
          </Link>
          <Link to="/report-found" className="dash-btn dash-secondary">
            + Report Found
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <section className="dashboard-body">
        
        {/* Glass Filter Tabs */}
        <div className="tabs-container">
          <div className="glass-tabs">
            {['all', 'lost', 'found', 'claimed'].map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Items Grid */}
        <div className="dashboard-grid-wrapper">
          <h3 className="section-heading">My Items ({filteredItems.length})</h3>
          
          {filteredItems.length > 0 ? (
            <div className="items-grid dashboard-grid">
              {filteredItems.map(item => (
                <div key={item.id} className="fade-in-item">
                  <ItemCard
                    title={item.title}
                    description={item.description}
                    imageUrl={item.imageUrl}
                  />
                  <div className={`status-badge status-${item.status}`}>
                    {item.status}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📂</div>
              <h3>No items found</h3>
              <p>You haven't reported any items in this category yet.</p>
            </div>
          )}
        </div>

      </section>
    </div>
  );
}

export default DashboardPage;