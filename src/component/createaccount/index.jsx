import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import Cookies from "js-cookie";
import "../authentication/index.css";

const CreateAccount = () => {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleCreateAccount = (e) => {
    e.preventDefault();
    Cookies.set("userEmail", email, { expires: 7 });
    Cookies.set("userPassword", password, { expires: 7 });
    Cookies.set("userFirstName", firstname, { expires: 7 });
    Cookies.set("userLastName", lastname, { expires: 7 });
    
    alert("Account created successfully! Please login.");
    navigate("/login");
  };

  return (
    <div className="auth-page">
      {/* Left: Image Panel */}
      <div className="auth-image-panel">
        <img
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1200"
          alt="Beautiful forest landscape"
          className="auth-bg-img"
        />
        <div className="auth-image-overlay">
          <div className="auth-glass-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 8v8M8 12h8"/>
            </svg>
          </div>
          <div className="auth-image-text">
            <h2>Your journey starts here.</h2>
            <p>Create an account to save your favorite destinations, build itineraries, and explore the world.</p>
          </div>
        </div>
      </div>

      {/* Right: Form Panel */}
      <div className="auth-form-panel">
        <form className="auth-form" onSubmit={handleCreateAccount}>
          <span className="auth-welcome-label">GET STARTED</span>
          <h1 className="auth-heading">Create your account</h1>
          <p className="auth-subtext">Join the Explorer community today.</p>

          <div className="auth-field-row">
            <div className="auth-field">
              <label htmlFor="firstname">First Name</label>
              <input
                type="text"
                id="firstname"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)}
                placeholder=""
                required
              />
            </div>
            <div className="auth-field">
              <label htmlFor="lastname">Last Name</label>
              <input
                type="text"
                id="lastname"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
                placeholder=""
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=""
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=""
              required
            />
          </div>

          <button type="submit" className="auth-submit-btn">
            Create Account
          </button>

          <p className="auth-switch-text">
            Already have an account?{" "}
            <Link to="/login" className="auth-switch-link">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default CreateAccount;