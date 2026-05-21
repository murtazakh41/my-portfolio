import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaDownload } from "react-icons/fa";
import { titles } from "../data/portfolioData";
import MYImage from "../assets/murtaza.jpeg";

export default function Hero({ scrollTo }) {
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen pt-32 flex items-center px-6 max-w-7xl mx-auto"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-cyan-400 font-mono tracking-widest uppercase block mb-3">
            Available For Hire
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-none mb-4">
            Hi, I am{" "}
            <span className="bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Murtaza Kamal
            </span>
          </h1>

          <div className="h-12 overflow-hidden mb-6">
            <AnimatePresence mode="wait">
              <motion.h3
                key={textIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="text-2xl md:text-3xl font-medium text-purple-400 font-mono"
              >
                {titles[textIndex]}
              </motion.h3>
            </AnimatePresence>
          </div>

          <p className="text-gray-400 text-base md:text-lg max-w-xl mb-8 leading-relaxed">
            I build production-ready frontend architectures. Transforming design
            wireframes into highly animated, responsive, and blazing-fast web
            platforms.
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 25px rgba(168, 85, 247, 0.5)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollTo("contact")}
              className="px-8 py-3.5 bg-gradient-to-r from-purple-500 to-blue-600 rounded-xl font-bold"
            >
              Hire Me
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3.5 bg-white/5 border border-white/10 rounded-xl font-bold flex items-center space-x-2"
            >
              <span>Download CV</span> <FaDownload />
            </motion.button>
          </div>

          <div className="flex space-x-5 text-xl text-gray-400">
            <motion.a
              href="https://github.com/murtazakh41"
              whileHover={{ scale: 1.2, color: "#a855f7" }}
            >
              <FaGithub />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/murtaza-kamal-592558384?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
              whileHover={{ scale: 1.2, color: "#06b6d4" }}
            >
              <FaLinkedin />
            </motion.a>
            <motion.a
              href="https://x.com/murtazakha57900?s=11"
              whileHover={{ scale: 1.2, color: "#3b82f6" }}
            >
              <FaTwitter />
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center relative"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={MYImage}
              alt="Murtaza"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 -z-10 w-72 h-72 md:w-96 md:h-96 bg-purple-600/20 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
