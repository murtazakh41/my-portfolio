import React from 'react';
import { motion } from 'framer-motion';
import { servicesData, fadeInUp, staggerContainer } from '../data/portfolioData';

export default function Services() {
  return (
    <motion.section id="services" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16"><h2 className="text-4xl font-bold mb-4">Core Competencies</h2><div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto rounded-full" /></div>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {servicesData.map((srv, idx) => (
          <motion.div key={idx} variants={fadeInUp} whileHover={{ y: -10, border: '1px solid rgba(168, 85, 247, 0.4)', boxShadow: "0 10px 25px rgba(168, 85, 247, 0.1)" }} className="p-8 rounded-3xl bg-white/[0.01] border border-white/5 transition-all flex flex-col justify-between group">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-xl text-purple-400 mb-6 group-hover:bg-purple-500 group-hover:text-white transition-all">{srv.icon}</div>
            <div><h3 className="text-xl font-bold mb-3">{srv.title}</h3><p className="text-gray-400 text-sm">{srv.desc}</p></div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}