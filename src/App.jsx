// src/App.jsx

import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

// --- COMPONENTS ---
import Navbar from './components/Navbar.jsx'; 
import Footer from './components/Footer.jsx';

// --- PAGES ---
import HomePage from './pages/HomePage.jsx'; 
import LoginPage from './pages/LoginPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx'; 
import DashboardPage from './pages/DashboardPage.jsx'; 
import ReportLostPage from './pages/ReportLostPage.jsx';
import ReportFoundPage from './pages/ReportFoundPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import PoliceDashboardPage from './pages/PoliceDashboardPage.jsx'; // ADDED: New Dashboard Import
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

// --- STUB PAGES ---
// Keep these until you create the actual files to prevent errors
const HowItWorksPage = () => <div className="main-content"><h1>How It Works</h1><p>Coming soon...</p></div>;
const PrivacyPolicyPage = () => <div className="main-content"><h1>Privacy Policy</h1><p>Coming soon...</p></div>;
const TermsOfServicePage = () => <div className="main-content"><h1>Terms of Service</h1><p>Coming soon...</p></div>;
const ForgotPasswordPage = () => <div className="main-content"><h1>Forgot Password</h1><p>Coming soon...</p></div>;

// --- RESPONSIVE LAYOUT FIX ---
// This injects styles to force full-width layout and override default Vite centering
const ResponsiveLayoutFix = () => (
  <style>{`
    /* 1. Global Box Sizing */
    *, *::before, *::after {
      box-sizing: border-box;
    }

    /* 2. Force Full Width on HTML/Body */
    html {
      width: 100% !important;
      height: 100% !important;
      margin: 0 !important;
      padding: 0 !important;
      overflow-x: hidden !important;
    }

    body {
      width: 100% !important;
      min-height: 100vh !important;
      margin: 0 !important;
      padding: 0 !important;
      background-color: #f9f9f9;
      /* KILL VITE DEFAULTS */
      display: block !important; 
      place-items: unset !important;
      text-align: left !important;
      max-width: none !important;
      min-width: 320px; /* Minimum phone width */
    }

    /* 3. Reset React Root */
    #root {
      width: 100% !important;
      min-height: 100vh !important;
      margin: 0 !important;
      padding: 0 !important;
      max-width: none !important;
      display: block !important;
    }
    
    /* 4. App Container (Flex Column) */
    .app-container {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      width: 100%;
      max-width: 100vw; /* Prevent horizontal scroll */
    }
    
    /* 5. Main Content Area */
    .main-content {
      flex: 1; /* Pushes footer down */
      width: 100%;
      max-width: 1300px; /* Max width for large screens */
      margin: 0 auto;
      padding: 2rem;
    }
    
    /* Mobile Padding */
    @media (max-width: 768px) {
      .main-content { padding: 1rem; }
    }
  `}</style>
);

function App() {
  // --- NUCLEAR JS FIX (CRITICAL FOR MOBILE VIEWPORT) ---
  // Forcefully resets styles on mount and ensures Meta Viewport exists
  useEffect(() => {
    // 1. Force Styles
    const elements = [document.documentElement, document.body, document.getElementById('root')];
    elements.forEach(el => {
      if (el) {
        el.style.width = '100%';
        el.style.maxWidth = 'none';
        el.style.margin = '0';
        el.style.padding = '0';
        el.style.display = 'block';
        el.style.placeItems = 'unset';
      }
    });

    // 2. Ensure Mobile Viewport Tag Exists 
    let meta = document.querySelector('meta[name="viewport"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'viewport';
      document.head.appendChild(meta);
    }
    meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0';
  }, []);

  return (
    <div className="app-container">
      {/* Inject the CSS fix */}
      <ResponsiveLayoutFix />
      
      <Navbar /> 

      <main className="main-content">
        <Routes>
          {/* Main Pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          
          {/* Report Pages */}
          <Route path="/report-lost" element={<ReportLostPage />} />
          <Route path="/report-found" element={<ReportFoundPage />} />
          
          {/* Admin / Authority Dashboards */}
          <Route path="/admin-dashboard" element={<AdminDashboardPage />} />
          <Route path="/police-dashboard" element={<PoliceDashboardPage />} /> {/* ADDED: New Route */}

          {/* Info Pages */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Secondary Pages (Stubs) */}
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;