import React from "react";
import logo from "../assets/MovieIcon.png";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav className="flex items-center justify-between  bg-yellow-300 p-4 shadow-md">
      <img className="w-[50px]" src={logo} alt="Movie App Logo" />
      <div className="flex space-x-6">
        <Link
          className="text-black font-bold text-xl hover:text-gray-200 transition-colors"
          to="/"
        >
          Movies{" "}
        </Link>
        <Link
          className="text-black font-bold text-xl hover:text-gray-200 transition-colors"
          to="/watchlist"
        >
          WatchList{" "}
        </Link>

         <Link
          to="/mood"
          className="text-black font-bold text-xl hover:text-gray-200 transition-colors"
        >
         Mood Selector
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
