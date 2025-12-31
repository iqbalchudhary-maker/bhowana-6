import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="w-full bg-green-600 px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-center sm:justify-start gap-4">
        
        <Link
          href="/"
          className="px-6 py-2 text-white bg-green-800 rounded-full text-center hover:bg-green-900 transition"
        >
          Home
        </Link>

        <Link
          href="/about"
          className="px-6 py-2 text-white bg-emerald-600 rounded-full text-center hover:bg-emerald-700 transition"
        >
          About
        </Link>

        <Link
          href="/courses"
          className="px-6 py-2 text-white bg-lime-600 rounded-full text-center hover:bg-lime-700 transition"
        >
          Courses
        </Link>

        <Link
          href="/contact"
          className="px-6 py-2 text-white bg-teal-600 rounded-full text-center hover:bg-teal-700 transition"
        >
          Contact
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;
