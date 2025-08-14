import React from "react";
import im1 from "./img/logo.png";
import { Link } from "react-router-dom";
import './Footer.css';

const Footer = () => {
  return (
    <div>
      <footer className="footer">
        <div className="footer-container">
          <img className="logo" src={im1} alt="Logo" />

          <div className="footer-col">
            <h4>Contact</h4>
            <p><strong>Address:</strong> 562 Wellington Road, Street 32, San Francisco</p>
            <p><strong>Phone:</strong> +01 2222 365 / (+91) 01 2345 6789</p>
            <p><strong>Hours:</strong> 10:00 - 18:00, Mon - Sat</p>
          </div>

          <div className="footer-col">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <Link to="/"><i className="fab fa-facebook-f"></i></Link>
              <Link to="/"><i className="fab fa-twitter"></i></Link>
              <Link to="/"><i className="fab fa-instagram"></i></Link>
              <Link to="/"><i className="fab fa-pinterest-p"></i></Link>
              <Link to="/"><i className="fab fa-youtube"></i></Link>
            </div>
          </div>

          <div className="footer-col">
            <h4>About</h4>
            <Link to="/">About Us</Link>
            <Link to="/">Privacy Policy</Link>
            <Link to="/">Terms & Conditions</Link>
            <Link to="/">Contact Us</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025, New Ect - HTML CSS Ecommerce Template</p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
