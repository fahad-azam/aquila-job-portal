import React from "react";
import { FaGithub, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const Year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="custom-shape-divider-top-1744953435">
 

        </div>

        <div className="footer-grid">
          <div className="footer-logo-section">
            <span>
              <Link to="/" className="footer-text-logo">
                LOGO
              </Link>
              <h5 className="footer-title">INAMSHA</h5>
              <p className="footer-subtitle">Physiotherapy and Rehabilitation Centre</p>
            </span>
          </div>

          <ul className="footer-section">
            <li className="footer-section-title">Location</li>
            <li className="footer-item">41A/1A KARL MARX SARANI</li>
            <li className="footer-item">BABU BAZAR</li>
            <li className="footer-item">ROYAL DOCTOR CHAMBER</li>
          </ul>

          <ul className="footer-section">
            <li className="footer-section-title">OFFICE HOURS</li>
            <li className="footer-item">Monday to Saturday</li>
            <li className="footer-item">4:00 PM TO 10:00 PM</li>
            <li className="footer-item">SUNDAY CLOSED</li>
          </ul>

          <div className="footer-section">
            <h2 className="footer-section-title">Contact</h2>
            <p className="footer-item">Email: info@inamsha.com</p>
            <p className="footer-item">Phone: +91 62 8921 3173</p>
            <div className="footer-social-icons">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="footer-social-icon"
              >
                <FaGithub />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="footer-social-icon"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="footer-social-icon"
              >
                <FaTwitter />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="footer-social-icon"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-newsletter">
          <div className="footer-newsletter-container">
            <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter Email..."
                className="footer-input"
                required
              />
              <button type="submit" className="footer-button">
                Submit
              </button>
            </form>
          </div>
        </div>

        <h5 className="footer-copyright">
          &copy; {Year} Aquila Consultants. All rights reserved.
        </h5>
      </div>
    </footer>
  );
};

export default Footer;
