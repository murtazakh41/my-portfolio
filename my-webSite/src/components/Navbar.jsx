import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar({ activeSection, scrollTo, mobileMenuOpen, setMobileMenuOpen }) {
  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-[#09090b]/70 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <motion.h1 
          whileHover={{ scale: 1.05 }}
          onClick={() => scrollTo('home')}
          className="text-2xl font-black tracking-wider cursor-pointer bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
        >
          MURTAZA
        </motion.h1>

        <nav className="hidden md:flex space-x-8">
          {['home', 'about', 'skills', 'services', 'projects', 'contact'].map((sec) => (
            <button
              key={sec}
              onClick={() => scrollTo(sec)}
              className={`capitalize transition-all font-medium text-sm relative ${activeSection === sec ? 'text-cyan-400 font-bold' : 'text-gray-400 hover:text-white'}`}
            >
              {sec}
              {activeSection === sec && (
                <motion.div layoutId="activeLine" className="absolute -bottom-1 left-0 right-0 h-[2px] bg-cyan-400" />
              )}
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(6, 182, 212, 0.6)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollTo('contact')} 
            className="px-5 py-2 rounded-full border border-cyan-400 text-cyan-400 text-sm font-semibold bg-transparent transition-all"
          >
            Let's Talk
          </motion.button>
        </div>

        <button className="md:hidden text-2xl" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full bg-[#09090b] border-b border-white/10 flex flex-col p-6 space-y-4 md:hidden backdrop-blur-xl"
          >
            {['home', 'about', 'skills', 'services', 'projects', 'contact'].map((sec) => (
              <button
                key={sec}
                onClick={() => scrollTo(sec)}
                className={`capitalize text-left text-lg py-2 ${activeSection === sec ? 'text-cyan-400' : 'text-gray-400'}`}
              >
                {sec}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}