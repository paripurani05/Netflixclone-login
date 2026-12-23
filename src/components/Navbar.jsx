import React from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="navbar">
      <img src={logo} alt="Netflix" className="logo" />

      <div className="nav-right">
        {/* ✅ Netflix-style language selector */}
        <div className="language-box">
          <span className="globe">文A</span>
          <select className="language-select">
            <option>English</option>
            <option>हिन्दी</option>
          </select>
        </div>

        <Link to="/signin" className="signin-btn">
          Sign In
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
