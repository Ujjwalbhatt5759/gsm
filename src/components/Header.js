"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import "./Header.css";

const Header = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="header">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Menu */}
          <div className="col-md-3">
            <ul className="menu-lists">
              <li>
                <Link href="/">Main</Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/Home">Home</Link>
              </li>
            </ul>
          </div>

          {/* Right Side */}
          <div className="col-md-3 offset-md-6">
            <div className="btn-logs d-flex align-items-center justify-content-between">

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="theme-toggle-btn mr-2"
                aria-label="Toggle Theme"
              >
                <span className={`icon ${theme === "dark" ? "rotate" : ""}`}>
                  {theme === "dark" ? "🌙" : "☀️"}
                </span>
              </button>

              {/* Auth Buttons */}
              {user ? (
                <div className="d-flex align-items-center">
                  <p className="m-0 text-white mr-3">{user.name}</p>
                  <button className="btn btn-danger" onClick={logout}>
                    Logout
                  </button>
                </div>
              ) : (
                <Link className="btn btn-primary" href="/login">
                  Login
                </Link>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Header;
