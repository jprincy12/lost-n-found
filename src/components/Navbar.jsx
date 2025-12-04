// src/components/Navbar.jsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import logo from '../assets/Logo.png'; 

function Navbar() {
  const [click, setClick] = useState(false);
  const isLoggedIn = false; 

  const handleClick = () => setClick(!click);
  const closeMobileMenu = () => setClick(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        
        {/* Logo Section */}
        <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
          <img src={logo} alt="LostNFound" className="navbar-logo-img" />
        </Link>

        {/* Hamburger Icon */}
        <div className="menu-icon" onClick={handleClick}>
          <span className={click ? "bar active" : "bar"}></span>
          <span className={click ? "bar active" : "bar"}></span>
          <span className={click ? "bar active" : "bar"}></span>
        </div>

        {/* Navigation Menu */}
        <div className={click ? "nav-menu active" : "nav-menu"}>
          
          <ul className="nav-links-list">
            <li className="nav-item">
              <Link to="/" className="nav-link" onClick={closeMobileMenu}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link" onClick={closeMobileMenu}>
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-link" onClick={closeMobileMenu}>
                Contact Us
              </Link>
            </li>
          </ul>

          <div className="nav-auth">
            {isLoggedIn ? (
              <Link to="/dashboard" className="nav-link profile-link" onClick={closeMobileMenu}>
                Profile
              </Link>
            ) : (
              <>
                <Link to="/login" className="nav-btn-login" onClick={closeMobileMenu}>
                  Login
                </Link>
                <Link to="/signup" className="nav-btn-signup" onClick={closeMobileMenu}>
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;