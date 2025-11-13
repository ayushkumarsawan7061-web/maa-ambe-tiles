import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-800 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-600 dark:text-gray-300">
        © {new Date().getFullYear()} MAA AMBE TILES. All rights reserved.
      </div>
    </footer>
  );
}