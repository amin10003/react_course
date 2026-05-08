import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <h1>Welcome to the Navbar Page</h1>
      <ul>
        <li>
          <Link to="/about">About Us</Link>
        </li>
        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>
        <li>
          <Link to="/profile">Profile</Link>
        </li>
        <li>
          <Link to="/">Home</Link>
        </li>
      </ul>
    </>
  );
}

export default Navbar;
