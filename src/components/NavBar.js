import React from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";

function NavBar() {
  return (
    <nav className="bottom-nav">
      <Link to="/dashboard">🏠</Link>
      <Link to="/health">❤️</Link>
      <Link to="/training">💪</Link>
      <Link to="/chat">🤖</Link>
      <Link to="/blockchain">💰</Link>
    </nav>
  );
}

export default NavBar;
