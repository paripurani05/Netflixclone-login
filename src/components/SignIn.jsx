import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/signin.css";
import logo from "../assets/logo.png";
import SignInFooter from "./SignInFooter";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSignIn = async () => {
    setSuccessMsg("");
    setErrorMsg("");

    if (!email || !password) {
      setErrorMsg("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.message || "Invalid email or password");
      } else {
        setSuccessMsg("✅ Verification completed successfully");
      }
    } catch (err) {
      setErrorMsg("Server error. Try again later.");
    }
  };

  return (
    <div className="signin-container">
      {/* Logo */}
      <Link to="/">
        <img src={logo} alt="Netflix Logo" className="signin-logo" />
      </Link>

      <div className="signin-content">
        <div className="signin-box">

          {/* SUCCESS MESSAGE */}
          {successMsg && (
            <div className="success-msg">{successMsg}</div>
          )}

          {/* ERROR MESSAGE */}
          {errorMsg && (
            <div className="error-msg">{errorMsg}</div>
          )}

          <h2>Sign In</h2>

          <input
            type="email"
            placeholder="Email or mobile number"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="signin-button" onClick={handleSignIn}>
            Sign In
          </button>

          <p className="or">OR</p>

          <button className="code-button">Use a sign-in code</button>

          <p className="forgot">Forgot password?</p>

          <div className="remember-row">
            <label className="remember-label">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
          </div>

          <div className="new-netflix">
            New to Netflix? <Link to="/">Sign up now.</Link>
          </div>

          <p className="captcha-text">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.
            <span> Learn more.</span>
          </p>
        </div>
      </div>

      <SignInFooter />
    </div>
  );
}

export default SignIn;
