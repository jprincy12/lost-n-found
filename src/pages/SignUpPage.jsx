// src/pages/SignUpPage.jsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField.jsx'; 
import './AuthForm.css'; // Uses the shared Aurora background

function SignUpPage() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      console.error("Passwords do not match!");
      return; 
    }
    console.log('Sign Up Form Data:', formData);
  };

  return (
    <div className="auth-container">
      <div className="auth-form-box">
        
        {/* Header Section */}
        <div className="auth-header">
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join the community and start helping others</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          
          <FormField
            label="Username"
            type="text"
            id="username"
            name="username"
            placeholder="Choose a username"
            value={formData.username}
            onChange={handleChange}
          />
          
          <FormField
            label="Email"
            type="email"
            id="email"
            name="email"
            placeholder="name@example.com"
            value={formData.email}
            onChange={handleChange}
          />
          
          <FormField
            label="Password"
            type="password"
            id="password"
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
          />

          <FormField
            label="Confirm Password"
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          
          <button type="submit" className="auth-button">
            Get Started
          </button>

        </form>

        <div className="auth-links">
          <p>Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage;