import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/hero.css";

function Hero() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleGetStarted = async () => {
    if (!email) {
      setError("Please enter email");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        { email }
      );

      if (res.data.success) {
        navigate("/finish-setup", {
          state: { email },
        });
      } else {
        setError(res.data.message);
      }
    } catch (err) {
      setError("Server not running");
    }
  };

  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Unlimited movies, shows, and more</h1>
          <h2>Starts at ₹149. Cancel anytime.</h2>
          <p>
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          <div className="hero-form">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button onClick={handleGetStarted}>
              Get Started →
            </button>
          </div>

          {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
      </div>
    </section>
  );
}

export default Hero;
