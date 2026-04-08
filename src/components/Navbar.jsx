import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">PasteApp</h1>

        {/* Links */}
        <ul className="flex font-semibold gap-10 text-xl">
          <li>
            <NavLink
              to="/"
              className="hover:text-sky-300 transition duration-200"
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/pastes"
              className="hover:text-yellow-400 transition duration-200"
            >
              Pastes
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/pastes/1"
              className="hover:text-yellow-400 transition duration-200"
            >
              View Paste
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
