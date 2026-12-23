import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ready.css";

function ReadyToWatch() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (!email) return alert("Please enter email");
    navigate("/finish-setup", { state: { email } });
  };

  return (
    <div className="ready-wrapper">
      <p className="ready-text">
        Ready to watch? Enter your email to create or restart your membership.
      </p>

      <div className="ready-form">
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={handleGetStarted}>
          Get Started <span>›</span>
        </button>
      </div>
    </div>
  );
}

export default ReadyToWatch;
