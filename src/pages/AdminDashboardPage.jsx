// src/pages/AdminDashboardPage.jsx
import React from 'react';
import './AdminDashboardPage.css';

function AdminDashboardPage() {
  // Fake Data defined INSIDE the component to ensure it exists
  const adminProfile = {
    name: 'Admin ABC',
    email: 'EMAIL@GMAIL.COM',
    userId: 'USER ID 123456789012',
  };

  const allReportedItems = [
    { id: 1, title: 'Found: Black Wallet', user: 'user1@gmail.com', location: 'Park' },
    { id: 2, title: 'Lost: Red Scarf', user: 'user2@gmail.com', location: 'Library' },
    { id: 3, title: 'Found: Airpods Case', user: 'user3@gmail.com', location: 'Cafeteria' },
  ];

  return (
    <div className="admin-dashboard-container">
      
      {/* Profile Section */}
      <section className="admin-card">
        <h2 className="admin-card-title">Admin Profile</h2>
        <div className="admin-profile-info">
          <p><strong>Name:</strong> {adminProfile.name}</p>
          <p><strong>Email:</strong> {adminProfile.email}</p>
          <p><strong>User ID:</strong> {adminProfile.userId}</p>
        </div>
        <button className="admin-btn">Edit Profile</button>
      </section>

      {/* Item Management Section */}
      <section className="admin-card">
        <h2 className="admin-card-title">Item Management</h2>
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Reported By</th>
                <th>Location</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {allReportedItems.map(item => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.user}</td>
                  <td>{item.location}</td>
                  <td>
                    <button className="admin-btn-small">View</button>
                    <button className="admin-btn-small btn-danger">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboardPage;