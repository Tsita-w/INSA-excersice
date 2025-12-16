import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h3>About INSA</h3>
              <p>The Information Network Security Agency (INSA) is Ethiopia's premier cybersecurity institution, responsible for protecting the nation's digital infrastructure.</p>
            </div>
            <div className="footer-col">
              <h3>Quick Links</h3>
              <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Services</a></li>
                <li><a href="#">News</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>Contact Us</h3>
              <address>
                <p>Information Network Security Agency</p>
                <p>Addis Ababa, Ethiopia</p>
                <p>Phone: +251 11 123 4567</p>
                <p>Email: info@insa.gov.et</p>
              </address>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Information Network Security Agency. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;