import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "../styles/signup.css";
import logo from "../assets/logo.png";

function SignUp() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get email passed from previous page (if any)
  const initialEmail = location.state?.email || "";

  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    // For now, just go to Sign In
    navigate("/signin");
  };

  return (
    <div className="signup-container">
      {/* LOGO */}
      <Link to="/">
        <img src={logo} alt="Netflix Logo" className="signup-logo" />
      </Link>

      {/* SIGN UP BOX */}
      <div className="signup-box">
        <p className="step-text">STEP <b>2</b> OF <b>3</b></p>
        <h1>Create a password to start your membership</h1>
        <p className="subtitle">
          Just a few more steps and you're done!
          <br />
          We hate paperwork, too.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Add a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="signup-btn">
            Next
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;

