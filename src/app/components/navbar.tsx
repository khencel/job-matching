"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li><a href="#" className="hover:text-blue-600">Home</a></li>
          <li><a href="#" className="hover:text-blue-600">Job Support Features</a></li>
          <li><a href="#" className="hover:text-blue-600">Find Jobs</a></li>
          <li><a href="#" className="hover:text-blue-600">Q&A</a></li>
          <li><a href="#" className="hover:text-blue-600">Contacts</a></li>
        </ul>

        <button 
          className="md:hidden text-gray-700 text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>

        <div className="text-2xl font-bold text-blue-600">
          <img 
            src="/logo1.png" 
            alt="Logo" 
            className="h-15 w-auto"
          />
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white shadow-md px-6 pb-4">
          <ul className="space-y-4 text-gray-700 font-medium">
            <li><a href="#" className="block hover:text-blue-600">Home</a></li>
            <li><a href="#" className="block hover:text-blue-600">Job Support Features</a></li>
            <li><a href="#" className="block hover:text-blue-600">Find Jobs</a></li>
            <li><a href="#" className="block hover:text-blue-600">Q&A</a></li>
            <li><a href="#" className="block hover:text-blue-600">Contacts</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
