import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import im1 from "./img/logo.png";
import "./Navbar.css";
import posthog from 'posthog-js';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const handleToggle = () => {
    setIsOpen(!isOpen);
    document.body.style.overflow = !isOpen ? "hidden" : "auto";
  };

  
  const handleClose = () => {
  setIsOpen(false);
  document.body.style.overflow = 'auto';
 posthog.capture('local_test_event', {
      source: 'localhost',
    });
//   // posthog.capture('modal_closed', {
//   //   modal_name: 'Close It', // you can change this name to match your context
//   // });
};


  return (
    <div className="fixed">
      <section id="header">
        <Link to="/">
          <img src={im1} className="logo" alt="logo" />
        </Link>

        <div>
          <ul id="navbar" className={isOpen ? "active" : ""}>
            <li>
              <Link
                to="/"
                className={location.pathname === "/" ? "active" : ""}
                onClick={handleClose}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/shop"
                className={location.pathname === "/shop" ? "active" : ""}
                onClick={handleClose}
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={location.pathname === "/about" ? "active" : ""}
                onClick={handleClose}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/sales"
                className={location.pathname === "/sales" ? "active" : ""}
                onClick={handleClose}
              >
                Sales
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={location.pathname === "/contact" ? "active" : ""}
                onClick={handleClose}
              >
                Contact
              </Link>
            </li>

            <li id="close">
              <i
                className="fa-solid fa-xmark"
                role="button"
                onClick={handleClose}
              ></i>
            </li>
          </ul>
        </div>

        <div id="mobile">
          <i
            id="bar"
            className="fa-solid fa-bars"
            role="button"
            onClick={handleToggle}
          ></i>
        </div>
      </section>
    </div>
  );
};

export default Navbar;
