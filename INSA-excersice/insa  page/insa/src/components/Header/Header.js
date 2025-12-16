// src/components/Header/Header.js
import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="insa-header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo-container">
          <img
            src={`${process.env.PUBLIC_URL}/images/logo.png`}
            alt="INSA Logo"
            className="main-logo"
          />
        </div>

        {/* Unified Navigation - All links same style */}
        <nav className="main-nav">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">News</a>
          <a href="#">Contact</a>
          <a href="#">Cyber Security</a>
          <a href="#">Network Infrastructure</a>
          <a href="#">Data Center</a>
          <a href="#">Software Development</a>
          <a href="#">ICT Consultancy</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;