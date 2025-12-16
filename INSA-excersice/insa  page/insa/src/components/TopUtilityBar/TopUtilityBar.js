// src/components/TopUtilityBar/TopUtilityBar.js
import React from 'react';
import { FaPhone, FaEnvelope, FaBox, FaClock, FaFacebook, FaYoutube } from 'react-icons/fa';
import './TopUtilityBar.css';

const TopUtilityBar = () => {
  return (
    <div className="top-utility-bar">
      <div className="utility-container">
        <div className="utility-contacts">
          <div className="utility-item">
            <FaPhone className="utility-icon" />
            <span>+251 11 123 4567</span>
          </div>
          <div className="utility-item">
            <FaEnvelope className="utility-icon" />
            <span>info@insa.gov.et</span>
          </div>
          <div className="utility-item">
            <FaBox className="utility-icon" />
            <span>P.O.Box 1234, Addis Ababa</span>
          </div>
          <div className="utility-item">
            <FaClock className="utility-icon" />
            <span>Mon-Fri: 2:30 PM - 11:30 PM</span>
          </div>
        </div>

        <div className="utility-right">
          <div className="language-switcher">
            <button className="language-btn active">English</button>
            <button className="language-btn">አማርኛ</button>
          </div>
          <div className="social-icons">
            <a href="https://facebook.com/insa.ethiopia" target="_blank" rel="noopener noreferrer">
              <FaFacebook className="social-icon" />
            </a>
            <a href="https://youtube.com/insa.ethiopia" target="_blank" rel="noopener noreferrer">
              <FaYoutube className="social-icon" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopUtilityBar;