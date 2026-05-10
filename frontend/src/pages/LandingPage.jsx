import React, { useContext } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { ThemeContext } from "../theme.js";

export default function LandingPage() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.background,
        color: theme.text,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "40px 20px",
      }}
    >
      {/* Logo */}
      <img src={logo} alt="MeetNew Logo" style={{ width: 130, marginTop: 20 }} />

      {/* Title */}
      <h1 style={{ fontSize: 45, marginTop: 15, fontWeight: "bold" }}>
        MeetNew
      </h1>

      {/* Tagline */}
      <p style={{ fontSize: 18, opacity: 0.8, maxWidth: 500 }}>
        Chat instantly with strangers from anywhere in the world.  
        Anonymous. Fast. Simple. Free.
      </p>

      {/* CTA BUTTON */}
      <Link to="/chat">
        <button
          style={{
            marginTop: 30,
            padding: "15px 40px",
            fontSize: 20,
            background: theme.primary,
            color: "white",
            border: "none",
            borderRadius: 12,
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Start Chatting ▶
        </button>
      </Link>

      {/* Features */}
      <div style={{ marginTop: 60, maxWidth: 700 }}>
        <h2 style={{ fontSize: 28, marginBottom: 20 }}>Why MeetNew?</h2>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            fontSize: 18,
          }}
        >
          <div>
            ⚡ <strong>Fast Matching</strong> — connect in seconds.
          </div>
          <div>
            🔐 <strong>Anonymous</strong> — no login required.
          </div>
          <div>
            🌙 <strong>Light & Dark Themes</strong> — choose your style.
          </div>
          <div>
            📈 <strong>Live Online Count</strong> — see how many users are on.
          </div>
          <div>
            😀 <strong>Emoji Support</strong> — express yourself better.
          </div>
        </div>
      </div>

      {/* Theme Toggle */}
      <div style={{ marginTop: 40 }}>
        <button
          onClick={toggleTheme}
          style={{
            padding: "12px 25px",
            background: theme.accent,
            borderRadius: 10,
            border: "none",
            color: "white",
            cursor: "pointer",
            fontSize: 18,
          }}
        >
          {theme.background === "#ffffff" ? "🌙 Dark Mode" : "🌞 Light Mode"}
        </button>
      </div>

      {/* Footer */}
      <footer style={{ marginTop: 60, opacity: 0.6, fontSize: 14 }}>
        © 2025 MeetNew · Privacy · Terms · Contact
      </footer>
    </div>
  );
}
