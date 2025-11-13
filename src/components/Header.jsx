import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">
          MAA AMBE TILES
        </Link>
        {/* Nav removed as per request */}
      </div>
    </header>
  );
}