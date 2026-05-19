import { useState } from "react";
import { useNavigate, Navigate, Link } from "react-router";
import Cookies from "js-cookie";
import "./index.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate authentication
    const storedEmail = Cookies.get("userEmail");
    const storedPassword = Cookies.get("userPassword");

    if (
      (username === "lokeshravella799@gmail.com" && password === "9949") ||
      (username === storedEmail && password === storedPassword && storedEmail)
    ) {
      // Store JWT token in cookie only (no localStorage)
      Cookies.set("authToken", "LokeshToken", { expires: 7 });
      navigate("/home");
    } else {
      alert("Invalid credentials. Please try again.");
    }
  };

  const jwtToken = Cookies.get("authToken");
  if (jwtToken !== undefined) {
    return <Navigate to="/home" />;
  }

  return (
    <div className="auth-page">
      {/* Left: Image Panel */}
      <div className="auth-image-panel">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Kedarnath_Temple_in_Rainy_season.jpg/1280px-Kedarnath_Temple_in_Rainy_season.jpg"
          alt="Beautiful nature landscape"
          className="auth-bg-img"
        />
        <div className="auth-image-overlay">
          <div className="auth-glass-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>
          </div>
          <div className="auth-image-text">
            <h2>Plan less. Wander more.</h2>
            <p>Sign in to save trips, track bookings, and pick up planning right where you left off.</p>
          </div>
        </div>
      </div>

      {/* Right: Form Panel */}
      <div className="auth-form-panel">
        <form className="auth-form" id="loginform" onSubmit={handleLogin}>
          <span className="auth-welcome-label">WELCOME BACK</span>
          <h1 className="auth-heading">Sign in to Explorer</h1>
          <p className="auth-subtext">Continue your travel journey.</p>

          <div className="auth-field">
            <label htmlFor="username">Email</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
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
            Sign in
          </button>

          <p className="auth-switch-text">
            New here?{" "}
            <Link to="/createaccount" className="auth-switch-link">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
