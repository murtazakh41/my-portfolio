import React from 'react';
import { FaArrowUp } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-6 text-center text-sm text-gray-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <p>© {new Date().getFullYear()} Murtaza. All rights reserved.</p>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="p-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white flex items-center space-x-2">
          <span>Top</span> <FaArrowUp />
        </button>
      </div>
    </footer>
  );
}