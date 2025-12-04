// src/pages/PoliceDashboardPage.jsx

import React, { useState } from 'react';
import './PoliceDashboardPage.css'; // This line links the component to the styles

// --- MOCK DATA ---
const policeData = {
    id: 'PID-7832',
    station: 'Central Precinct - District 4',
    privileges: ['Item Verification', 'Status Update', 'Reporter Contact'],
};

const mockItems = [
    { 
        id: 101, 
        title: 'Found: Blue backpack with laptop', 
        status: 'Pending', 
        location: 'University Library Entrance', 
        reporter: 'Jane Doe (user1@mail.com)', 
        claimer: 'N/A',
        verified: false 
    },
    { 
        id: 102, 
        title: 'Lost: Gold Wedding Ring', 
        status: 'Verified', 
        location: 'Downtown Park, near fountain', 
        reporter: 'John Smith (user2@mail.com)', 
        claimer: 'Sarah Connor (sc@mail.com)',
        verified: true
    },
    { 
        id: 103, 
        title: 'Found: Set of Car Keys (Honda)', 
        status: 'Resolved', 
        location: 'Local Grocery Store Parking', 
        reporter: 'Michael B. (user3@mail.com)', 
        claimer: 'Michael B. (Claimed)',
        verified: true
    },
    { 
        id: 104, 
        title: 'Lost: Passport (UK)', 
        status: 'Pending', 
        location: 'Airport Gate B12', 
        reporter: 'Emily Watson (ew@mail.com)', 
        claimer: 'N/A',
        verified: false
    },
];
// --- END MOCK DATA ---

const StatusBadge = ({ status }) => {
    let className = "badge ";
    if (status === 'Pending') className += 'status-pending';
    if (status === 'Verified') className += 'status-verified';
    if (status === 'Resolved') className += 'status-resolved';
    return <span className={className}>{status}</span>;
};

const ItemCard = ({ item }) => {
    const [currentStatus, setCurrentStatus] = useState(item.status);
    const [isVerified, setIsVerified] = useState(item.verified);

    const handleVerify = () => {
        setIsVerified(true);
        console.log(`Item ${item.id} verified.`);
    };

    const handleUpdateStatus = () => {
        if (currentStatus === 'Pending') setCurrentStatus('Verified');
        else if (currentStatus === 'Verified') setCurrentStatus('Resolved');
        else setCurrentStatus('Pending');
        console.log(`Item ${item.id} status updated to: ${currentStatus}`);
    };

    return (
        <div className="item-card">
            <h3 className="item-title">{item.title}</h3>
            
            <div className="item-details">
                <p className="detail-line"><strong>Location:</strong> <span className="detail-value">{item.location}</span></p>
                <p className="detail-line"><strong>Reporter:</strong> <span className="detail-value detail-reporter">{item.reporter}</span></p>
                <p className="detail-line"><strong>Claimer:</strong> <span className="detail-value detail-claimer">{item.claimer}</span></p>
            </div>
            
            <div className="item-status">
                <p className="detail-line"><strong>Current Status:</strong> <StatusBadge status={currentStatus} /></p>
                <p className="detail-line"><strong>Verification:</strong> 
                    <StatusBadge status={isVerified ? 'Verified' : 'Pending'} />
                </p>
            </div>
            
            <div className="item-actions">
                {!isVerified && (
                    <button className="action-btn btn-verify" onClick={handleVerify}>
                        <i className="fas fa-check-circle"></i> Verify Item
                    </button>
                )}
                <button className="action-btn btn-update" onClick={handleUpdateStatus}>
                    <i className="fas fa-sync-alt"></i> Update Status
                </button>
            </div>
        </div>
    );
};


function PoliceDashboardPage() {
    const [searchTerm, setSearchTerm] = useState('');
    
    const PoliceTopNav = () => (
        <div className="police-top-nav">
            <div className="police-nav-links">
                <a href="/">Home</a>
                <a href="/police-dashboard">Search Items</a>
                <a href="/categories">Categories</a>
            </div>
            <div className="police-nav-actions">
                {/* Removed Logout button */}
            </div>
        </div>
    );
    
    const filteredItems = mockItems.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );


    return (
        <div className="police-dashboard-container">
            {/* Load Font Awesome for icons */}
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css" />

            {/* 4.1 Navbar */}
            <PoliceTopNav /> 

            <h1 className="police-dashboard-header">Police Dashboard</h1>

            {/* 4.2 Basic Information Section */}
            <section className="police-info-card">
                <span className="info-icon-badge">
                    <i className="fas fa-shield-alt"></i>
                </span>
                <div className="info-details">
                    <h3>Welcome, Officer {policeData.id}</h3>
                    <p><strong>Station:</strong> {policeData.station}</p>
                    <p><strong>Status:</strong> 
                        <span className="verification-privilege">Active</span>
                    </p>
                    <p className='text-sm mt-1'>Access: {policeData.privileges.join(' | ')}</p>
                </div>
            </section>

            {/* 4.3 Search and Filters */}
            <section className="police-filter-bar">
                <div className="search-input-wrapper">
                    <i className="fas fa-search search-icon"></i>
                    <input
                        type="text"
                        placeholder="Search by Title, Location, or Reporter..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="filter-button">Lost Items (4)</button>
                <button className="filter-button">Found Items (6)</button>
            </section>

            {/* 4.4 Items Panel */}
            <section className="police-items-panel">
                {filteredItems.length > 0 ? (
                    filteredItems.map(item => (
                        <ItemCard key={item.id} item={item} />
                    ))
                ) : (
                    <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#a0aec0' }}>
                        No items match your search criteria.
                    </p>
                )}
            </section>
        </div>
    );
}

export default PoliceDashboardPage;