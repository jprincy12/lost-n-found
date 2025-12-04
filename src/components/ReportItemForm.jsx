// src/components/ReportItemForm.jsx

import React, { useState } from 'react';
import FormField from './FormField.jsx'; // Reusing our simple field
import '../pages/ReportItemForm.css'; // Using the CSS we just made

// We accept a 'formType' prop ("lost" or "found")
function ReportItemForm({ formType }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    itemImage: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'itemImage') {
      setFormData(prevState => ({ ...prevState, itemImage: files[0] }));
    } else {
      setFormData(prevState => ({ ...prevState, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`Submitting ${formType} item:`, formData);
    // Later, we'll send this to our backend API
  };

  // Dynamically set the title based on the prop
  const title = formType === 'lost' ? 'Report a Lost Item' : 'Report a Found Item';

  return (
    <div className="report-form-container">
      <h1 className="report-form-title">{title}</h1>
      <form className="report-form" onSubmit={handleSubmit}>
        
        <FormField
          label="Item Title"
          type="text"
          id="title"
          name="title"
          placeholder="e.g., 'Black Leather Wallet', 'iPhone 12 Pro'"
          value={formData.title}
          onChange={handleChange}
        />

        <div className="form-field">
          <label htmlFor="description" className="form-label">Description</label>
          <textarea
            id="description"
            name="description"
            className="form-input"
            placeholder="Provide details: color, brand, where you lost/found it..."
            value={formData.description}
            onChange={handleChange}
            rows="5"
          ></textarea>
        </div>

        <div className="form-field">
          <label htmlFor="category" className="form-label">Category</label>
          <select
            id="category"
            name="category"
            className="form-input"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select a category...</option>
            <option value="electronics">Electronics</option>
            <option value="keys">Keys</option>
            <option value="wallets">Wallets / Bags</option>
            <option value="clothing">Clothing</option>
            <option value="other">Other</option>
          </select>
        </div>

        <FormField
          label="Location"
          type="text"
          id="location"
          name="location"
          placeholder="e.g., 'Main Library, 2nd Floor', 'Central Park by the fountain'"
          value={formData.location}
          onChange={handleChange}
        />

        <div className="form-field">
          <label htmlFor="itemImage" className="form-label">Upload Image (Optional)</label>
          <input
            type="file"
            id="itemImage"
            name="itemImage"
            className="form-input"
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="form-submit-btn">
          Submit Report
        </button>
      </form>
    </div>
  );
}

export default ReportItemForm;