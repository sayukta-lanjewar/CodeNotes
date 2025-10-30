// src/components/Navbar.js
import React from "react";
import "./Navbar.css";

const Navbar = ({ user }) => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">CodeSnippets</div>
      <ul className="navbar-links">
        <li><a href="/">Home</a></li>
        <li><a href="/saved">Saved Snippets</a></li>
        {user ? (
          <>
            <li><a href="/profile">Profile</a></li>
            <li><a href="/logout">Logout</a></li>
          </>
        ) : (
          <li><a href="/login">Login</a></li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
