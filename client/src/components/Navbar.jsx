import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

// 1. Santa's Kitchen Brand Logo SVG
function BrandLogo() {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 100 100"
      className="navbar-logo"
      style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.25))" }}
    >
      {/* Outer circular badge */}
      <circle cx="50" cy="50" r="46" fill="#044529" stroke="#E6C687" strokeWidth="3" />
      <circle cx="50" cy="50" r="41" fill="#7A1C24" stroke="#E6C687" strokeWidth="1.5" />

      {/* Golden stars & decorative holly */}
      <circle cx="50" cy="50" r="37" fill="none" stroke="#E6C687" strokeDasharray="3 3" />
      <path d="M 22,50 Q 18,48 20,44 Q 24,45 23,48" fill="#E6C687" />
      <path d="M 78,50 Q 82,48 80,44 Q 76,45 77,48" fill="#E6C687" />
      <polygon points="50,11 52,16 57,16 53,19 55,24 50,21 45,24 47,19 43,16 48,16" fill="#E6C687" />

      {/* Santa's Chef Hat & Face */}
      <path d="M 37,35 C 33,26 43,21 47,24 C 50,18 58,19 61,24 C 66,24 67,29 63,35 Z" fill="#FFF4E6" stroke="#4A0E17" strokeWidth="1.5" />
      <path d="M 37,35 H 63 V 40 H 37 Z" fill="#E6C687" stroke="#4A0E17" strokeWidth="1.5" />
      <circle cx="43" cy="37.5" r="2" fill="#7A1C24" />
      <circle cx="57" cy="37.5" r="2" fill="#7A1C24" />

      {/* Beard & Face */}
      <circle cx="50" cy="46" r="10" fill="#FFD1B3" />
      <path d="M 39,45 C 35,53 42,68 50,68 C 58,68 65,53 61,45 C 57,47 53,48 50,47 C 47,48 43,47 39,45 Z" fill="#FFF4E6" stroke="#4A0E17" strokeWidth="1" />
      <circle cx="46" cy="44" r="1.5" fill="#2B0A0D" />
      <circle cx="54" cy="44" r="1.5" fill="#2B0A0D" />
      <ellipse cx="45" cy="46" rx="2.5" ry="1.5" fill="#FF8080" opacity="0.6" />
      <ellipse cx="55" cy="46" rx="2.5" ry="1.5" fill="#FF8080" opacity="0.6" />
      <path d="M 42,47 Q 50,51 58,47" fill="none" stroke="#2B0A0D" strokeWidth="1.2" />

      {/* Mustache */}
      <path d="M 44,48 Q 50,52 46,55 Q 50,52 50,50 Q 50,52 54,55 Q 50,52 56,48 Z" fill="#FFF" stroke="#4A0E17" strokeWidth="1" />

      {/* Cross Wooden Spoon & Whisk behind Santa */}
      <path d="M 28,62 L 38,50" stroke="#E6C687" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="26" cy="64" rx="3" ry="5" fill="#E6C687" stroke="#4A0E17" strokeWidth="1" transform="rotate(-30 26 64)" />
      <path d="M 72,62 L 62,50" stroke="#E6C687" strokeWidth="3" strokeLinecap="round" />
      <circle cx="74" cy="64" r="4" fill="none" stroke="#E6C687" strokeWidth="1.5" />
    </svg>
  );
}

// 2. Saved Recipes (Bookmark outline matching your image) SVG
function SavedIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FFF4E6"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="navbar-icon"
    >
      <path d="M5 7a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14l-7-5-7 5V7z" />
    </svg>
  );
}

// 3. Login User Badge with Santa Hat SVG (bigger!)
function LoginIcon() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      className="navbar-icon navbar-login-icon"
    >
      {/* Circular border */}
      <circle cx="12" cy="12" r="10" stroke="#FFF4E6" strokeWidth="1.5" />
      {/* User torso */}
      <path
        d="M 6,19 C 6,16 8,14.5 12,14.5 C 16,14.5 18,16 18,19"
        stroke="#FFF4E6"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* User head */}
      <circle cx="12" cy="10" r="3.5" fill="#FFF4E6" />
      {/* Tiny Santa Hat tilted on head */}
      <path d="M 9.5,8 C 10.5,5 13.5,4.5 14.5,5 C 15.5,5.5 15.5,6.5 15,7" fill="#FF3344" />
      <ellipse cx="12" cy="8" rx="2.5" ry="1.2" fill="#FFFFFF" />
      <circle cx="15.5" cy="7" r="1.2" fill="#FFFFFF" />
    </svg>
  );
}

function Navbar() {
  const location = useLocation();
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (token && storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUserName(parsed.name || "Chef");
      } catch {
        setUserName("");
      }
    } else {
      setUserName("");
    }
  }, [location.pathname]);

  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand">
        <BrandLogo />
        <span className="navbar-title">Santa&apos;s Kitchen</span>
      </Link>

      <nav className="navbar-links">
        <Link to="/saved" className="navbar-link navbar-btn">
          <SavedIcon />
          <span>Saved Recipes</span>
        </Link>

        <Link to="/login" className="navbar-link navbar-btn">
          <LoginIcon />
          <span>{userName || "Login"}</span>
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;