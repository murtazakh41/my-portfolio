import React from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16"><h2 className="text-4xl font-bold mb-4">Selected Deployments</h2><div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto rounded-full" /></div>
      <div className="grid md:grid-cols-3 gap-8">
        {projectsData.map((proj, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="rounded-3xl overflow-hidden bg-white/[0.01] border border-white/10 flex flex-col group relative">
            <div className="h-52 overflow-hidden relative">
              <div className="absolute inset-0 bg-black/60 z-10 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all"><button className="px-5 py-2.5 bg-white text-black font-bold text-sm rounded-xl">Live Preview</button></div>
              <img src={proj.image} alt={proj.title} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" />
            </div>
            <div className="p-6 flex flex-col flex-grow justify-between">
              <div><h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">{proj.title}</h3><p className="text-gray-400 text-sm mb-4">{proj.desc}</p></div>
              <div className="flex flex-wrap gap-2">{proj.tech.map((t, i) => <span key={i} className="px-3 py-1 text-xs font-mono rounded-full bg-white/5 border border-white/10 text-gray-300">{t}</span>)}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}