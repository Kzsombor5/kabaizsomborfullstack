import React from "react";
import { Link } from "react-router-dom";
import '../css/Navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-link">Főoldal</Link>
      <Link to="/add-user" className="nav-link">Felhasználó Hozzáadása</Link>
    </nav>
  );
};

export default Navbar;