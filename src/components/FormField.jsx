// src/components/FormField.jsx

import React from 'react';
import './FormField.css'; // We'll create this

// This component takes props to make it reusable
function FormField({ label, type, id, name, placeholder, value, onChange }) {
  return (
    <div className="form-field">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input
        type={type}
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="form-input"
        required 
      />
    </div>
  );
}

export default FormField;