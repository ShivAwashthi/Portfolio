import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center sticky top-0 z-50 shadow-md">

      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-400 tracking-wide">
        Shiv Awashthi
      </h1>

      {/* Navigation */}
      <nav className="flex gap-8 text-lg">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-blue-400 border-b-2 border-blue-400 pb-1"
              : "hover:text-blue-400 transition"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? "text-blue-400 border-b-2 border-blue-400 pb-1"
              : "hover:text-blue-400 transition"
          }
        >
          About
        </NavLink>

        <NavLink
          to="/product"
          className={({ isActive }) =>
            isActive
              ? "text-blue-400 border-b-2 border-blue-400 pb-1"
              : "hover:text-blue-400 transition"
          }
        >
          Projects
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive
              ? "text-blue-400 border-b-2 border-blue-400 pb-1"
              : "hover:text-blue-400 transition"
          }
        >
          Contact
        </NavLink>

      </nav>

    </header>
  );
};

export default Header;