import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../data/portfolioData';

export default function About() {
  return (
    <motion.section id="about" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp} className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16"><h2 className="text-4xl font-bold mb-4">About My Journey</h2><div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto rounded-full" /></div>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 p-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md flex flex-col justify-center">
          <h3 className="text-2xl font-semibold mb-4 text-cyan-400">Engineering High Fidelity Interfaces</h3>
          <p className="text-gray-300 leading-relaxed mb-6">I am a web developer obsessed with performance and sleek animations. Specializing in React, Tailwind, and custom interactivity.</p>
          <div className="grid grid-cols-2 gap-4 text-sm font-mono text-gray-400"><div><span className="text-purple-400">Location:</span> Pakistan</div><div><span className="text-purple-400">Availability:</span> Full-Time</div></div>
        </div>
        <div className="grid grid-rows-2 gap-6">
          {[['03+', 'Years Experience', 'border-purple-500/20 shadow-neonPurple'], ['40+', 'Projects Done', 'border-cyan-500/20 shadow-neonCyan']].map((stat, i) => (
            <motion.div key={i} whileHover={{ scale: 1.03 }} className={`p-6 rounded-3xl bg-black border ${stat[2]} flex flex-col justify-center items-center text-center`}>
              <h2 className="text-4xl font-black text-white mb-1">{stat[0]}</h2><p className="text-sm text-gray-400 uppercase">{stat[1]}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}