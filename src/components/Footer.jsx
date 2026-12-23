import React from "react";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer container">
      <p className="footer-top">Questions? Call 000-800-919-1694</p>

      <div className="footer-columns">
        <div className="column">
          <button className="footer-link">FAQ</button>
          <button className="footer-link">Investor Relations</button>
          <button className="footer-link">Privacy</button>
          <button className="footer-link">Speed Test</button>
        </div>

        <div className="column">
          <button className="footer-link">Help Centre</button>
          <button className="footer-link">Jobs</button>
          <button className="footer-link">Cookie Preferences</button>
          <button className="footer-link">Legal Notices</button>
        </div>

        <div className="column">
          <button className="footer-link">Account</button>
          <button className="footer-link">Ways to Watch</button>
          <button className="footer-link">Corporate Information</button>
          <button className="footer-link">Only on Clone</button>
        </div>

        <div className="column">
          <button className="footer-link">Media Centre</button>
          <button className="footer-link">Terms of Use</button>
          <button className="footer-link">Contact Us</button>
        </div>
      </div>

      <select className="footer-lang" aria-label="language">
        <option>English</option>
        <option>हिन्दी</option>
      </select>

      <p className="footer-note">Netflix India</p>
    </footer>
  );
}
