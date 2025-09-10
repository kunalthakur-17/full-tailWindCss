import React from "react";

export default function Navbar() {
  return (
    <div className="bg-black text-white m-0 flex justify-between items-center p-4">
      {/* Logo/Brand */}
      <div className="font-bold text-lg">
        <a href="#">MyLogo</a>
      </div>

      {/* Navigation */}
      <ul className="flex space-x-6 list-none m-0">
        <li>
          <a href="#" className="hover:text-gray-400">
            Home
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-gray-400">
            About
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-gray-400">
            Services
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-gray-400">
            Portfolio
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-gray-400">
            Contact
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-gray-400">
            Blog
          </a>
        </li>
      </ul>
    </div>
  );
}
