import React from 'react';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-black/30 backdrop-blur-lg border-b border-white/20">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <div className="text-2xl font-bold text-white tracking-wider">
          KAVI.EDITS
        </div>
        {/* Navigation Links */}
        <ul className="flex space-x-6 text-white">
          <li>
            <a href="#work" className="hover:text-gray-300 transition-colors">
              Work
            </a>
          </li>
          <li>
            <a href="#color-grade" className="hover:text-gray-300 transition-colors">
              Color Grade
            </a>
          </li>
          <li>
            <a href="#tools" className="hover:text-gray-300 transition-colors">
              Tools
            </a>
          </li>
          <li>
            <a href="#book" className="hover:text-gray-300 transition-colors">
              Book
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
