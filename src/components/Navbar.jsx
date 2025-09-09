import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" end>Home</NavLink>
    </nav>
  );
};

export default Navbar;
