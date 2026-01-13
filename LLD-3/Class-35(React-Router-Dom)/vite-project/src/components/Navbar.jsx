import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">My App</div>
      <ul className="nav-links">
        {/* <a href="/">Home</a>
        <a href="/about">About</a>
        <a href ="Contact">Contact</a> */}
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="Contact">Contact</Link>
      </ul>
    </nav>
  );
}

export default Navbar;
//Link wont reload the complete page it just renders the component
