
import React from "react";
import { Link } from "react-router-dom";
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
      {/* Chef Toque */}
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

// 2. Saved Recipes (Cozy Cookbook with Bookmark & Ribbon) SVG
function SavedIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className="navbar-icon"
    >
      {/* Book cover */}
      <rect x="3" y="2" width="16" height="20" rx="2" fill="#7A1C24" stroke="#FFF4E6" strokeWidth="1.5" />
      {/* Book spine details */}
      <rect x="3" y="2" width="3" height="20" fill="#4A0E17" />
      <line x1="6" y1="2" x2="6" y2="22" stroke="#E6C687" strokeWidth="1" />
      {/* Pages edge on right */}
      <path d="M 19,3 H 21 V 21 H 19 Z" fill="#FFF4E6" opacity="0.85" />
      {/* Holly / Star on cover */}
      <polygon points="11.5,6.5 12.5,9 15,9 13,10.5 13.8,13 11.5,11.5 9.2,13 10,10.5 8,9 10.5,9" fill="#E6C687" />
      <circle cx="11.5" cy="15" r="1.5" fill="#FFF4E6" />
      <circle cx="14" cy="15" r="1" fill="#E6C687" />
      <circle cx="9" cy="15" r="1" fill="#E6C687" />
      {/* Bookmark ribbon hanging down */}
      <path d="M 14,21 V 24 L 16.5,22.5 L 19,24 V 21 Z" fill="#FF3344" />
    </svg>
  );
}

// 3. Login User Badge with Santa Hat SVG
function LoginIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className="navbar-icon"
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
  return (
    <header className="navbar">
      <a href="/" className="navbar-brand">
        <BrandLogo />
        <span className="navbar-title">Santa&apos;s Kitchen</span>
      </a>

      <nav className="navbar-links">
        <Link to="/saved" className="navbar-link">
          <SavedIcon />
          <span>Saved Recipes</span>
        </Link>
        <Link to="/login" className="navbar-link">
          <LoginIcon />
          <span>Login</span>
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;