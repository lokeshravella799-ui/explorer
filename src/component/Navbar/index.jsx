import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router";
import Cookies from "js-cookie";
import "./index.css";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Get user info from cookies
  const firstName = Cookies.get("userFirstName") || "User";
  const email = Cookies.get("userEmail") || "user@explorer.com";

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    Cookies.remove("authToken");
    setIsDropdownOpen(false);
    navigate("/");
  };

  return (
    <nav className="glass-navbar">
      <div className="nav-logo">
        <Link to="/home">🌿The Explores</Link>
      </div>

      <div className="menu-icon" onClick={toggleMobileMenu}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          className="bi bi-list"
          viewBox="0 0 16 16"
        >
          {isMobileMenuOpen ? (
            <path
              fillRule="evenodd"
              d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"
            />
          ) : (
            <path
              fillRule="evenodd"
              d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z"
            />
          )}
        </svg>
      </div>

      <div className={`nav-links ${isMobileMenuOpen ? "active" : ""}`}>
        <Link to="/home" onClick={() => setIsMobileMenuOpen(false)}>
          Home
        </Link>
        <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>
          About Us
        </Link>
        <Link
          to="/RecommendationContent"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          Recommendations
        </Link>

        {/* Profile Dropdown */}
        <div className="profile-wrapper" ref={dropdownRef}>
          <button className="profile-btn" onClick={toggleDropdown}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              fill="currentColor"
              className="bi bi-person-circle"
              viewBox="0 0 16 16"
            >
              <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
              <path
                fillRule="evenodd"
                d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"
              />
            </svg>
          </button>

          {isDropdownOpen && (
            <div className="profile-dropdown">
              {/* User Info Header */}
              <div className="dropdown-header">
                <div className="dropdown-avatar">
                  {firstName[0].toUpperCase()}
                </div>
                <div className="dropdown-user-info">
                  <span className="dropdown-name">{firstName}</span>
                  <span className="dropdown-email">{email}</span>
                </div>
              </div>

              <div className="dropdown-divider" />

              {/* Menu Items */}
              <Link to="/home" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                Dashboard
              </Link>

              <Link to="/RecommendationContent" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                My Recommendations
              </Link>

              <Link to="/explore" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                Explore Wildlife
              </Link>

              <Link to="/about" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                About Us
              </Link>

              <div className="dropdown-divider" />

              <button className="dropdown-item dropdown-logout" onClick={handleLogout}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
