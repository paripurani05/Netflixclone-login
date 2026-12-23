import React from "react";
import "../styles/signinfooter.css";

function SignInFooter() {
  return (
    <footer className="signin-footer">
      <p className="call">Questions? Call 000-800-919-1743 (Toll-Free)</p>

      <div className="footer-links">
        <a href="/faq">FAQ</a>
        <a href="/help">Help Centre</a>
        <a href="/terms">Terms of Use</a>
        <a href="/privacy">Privacy</a>
        <a href="/cookies">Cookie Preferences</a>
        <a href="/corporate">Corporate Information</a>
      </div>

      <select className="language-select">
        <option>English</option>
        <option>हिन्दी</option>
      </select>
    </footer>
  );
}

export default SignInFooter;
