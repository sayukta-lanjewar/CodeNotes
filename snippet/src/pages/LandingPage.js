// src/pages/LandingPage.js
import React from "react";
import "./LandingPage.css";

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="glass-card">
        <h1>Welcome to CodeNotes</h1>
        <p>Your personal snippet organizer and code notes manager.</p>
        <div className="landing-buttons">
          <button onClick={() => window.scrollTo({ top: 600, behavior: "smooth" })}>
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
