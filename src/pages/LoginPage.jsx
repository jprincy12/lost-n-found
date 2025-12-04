// src/pages/LoginPage.jsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField.jsx'; 
import './AuthForm.css'; // Make sure this imports the updated CSS

function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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
    // This is where you would call your backend API
    console.log('Login Form Data:', formData);
  };

  return (
    <div className="auth-container">
      <div className="auth-form-box">
        
        {/* Header Section */}
        <div className="auth-header">
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Enter your details to sign in to your account</p>
        </div>
        
        <form className="auth-form" onSubmit={handleSubmit}>
          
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
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
          />

          <div className="forgot-password">
            <Link to="/forgot-password">Forgot password?</Link>
          </div>
          
          <button type="submit" className="auth-button">
            Sign In
          </button>

        </form>

        <div className="auth-links">
          <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;