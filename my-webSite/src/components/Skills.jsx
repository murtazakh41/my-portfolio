import React from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="py-32 bg-black/40 backdrop-blur-2xl px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16"><h2 className="text-4xl font-bold mb-4">Technical Stack</h2><div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto rounded-full" /></div>
        <div className="space-y-8">
          {skillsData.map((skill, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center"><div className="flex items-center space-x-3 text-lg">{skill.icon}<span className="font-medium">{skill.name}</span></div><span className="text-sm font-mono text-cyan-400">{skill.level}%</span></div>
              <div className="h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="h-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}