import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import "../styles/finishsetup.css";
import logo from "../assets/logo.png";
import devices from "../assets/lcp.png";

function FinishSetup() {
  const location = useLocation();
  const email = location.state?.email;

  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleSendLink = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/send-password",
        { email }
      );

      if (res.data.success) {
        setMsg("✅ Password sent to your email");
        setError("");
      } else {
        setError(res.data.message);
      }
    } catch (err) {
      setError("Server error. Try again later.");
    }
  };

  return (
    <div className="finish-container">
      <header className="finish-header">
        <Link to="/">
          <img src={logo} alt="Netflix" className="finish-logo" />
        </Link>

        <Link to="/signin" className="finish-signin">
          Sign In
        </Link>
      </header>

      <div className="finish-content">
        <img src={devices} alt="Devices" className="device-image" />

        <p className="step-text">Step 1 of 3</p>

        <h1 className="finish-title">
          Finish setting up your account
        </h1>

        <p className="finish-desc">
          We will send a sign-up link to <b>{email}</b> so you can use Netflix
          without a password on any device.
        </p>

        {/* SUCCESS MESSAGE */}
        {msg && <p style={{ color: "green", marginBottom: "10px" }}>{msg}</p>}

        {/* ERROR MESSAGE */}
        {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}

        <button className="send-link-btn" onClick={handleSendLink}>
          Send Link
        </button>
      </div>
    </div>
  );
}

export default FinishSetup;
