import React from 'react';
import { FaPalette, FaCode, FaLaptopCode, FaMobileAlt } from 'react-icons/fa';
import { SiHtml5, SiJavascript, SiReact, SiTailwindcss, SiLaravel } from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa';

export const titles = ["Frontend Developer", "React Expert", "UI/UX Designer"];

export const skillsData = [
  { name: "React JS", level: 90, icon: React.createElement(SiReact, { className: "text-cyan-400" }) },
  { name: "JavaScript", level: 85, icon: React.createElement(SiJavascript, { className: "text-yellow-400" }) },
  { name: "Tailwind CSS", level: 95, icon: React.createElement(SiTailwindcss, { className: "text-teal-400" }) },
  { 
    name: "HTML5 & CSS3", 
    level: 95, 
    icon: React.createElement("div", { className: "flex space-x-1" }, 
      React.createElement(SiHtml5, { className: "text-orange-500" }), 
      React.createElement(FaCss3Alt, { className: "text-blue-500" })
    ) 
  },
  { name: "Laravel Blade", level: 75, icon: React.createElement(SiLaravel, { className: "text-red-500" }) },
];

export const servicesData = [
  { title: "Web Design", desc: "Crafting visually stunning, modern, and high-fidelity UI/UX concepts.", icon: React.createElement(FaPalette) },
  { title: "Frontend Development", desc: "Building scalable, clean, and component-driven React applications.", icon: React.createElement(FaCode) },
  { title: "Responsive Design", desc: "Ensuring pixel-perfect consistency across all mobile, tablet, and desktop viewports.", icon: React.createElement(FaMobileAlt) },
  { title: "UI/UX Architecture", desc: "Optimizing user flows, interaction models, and performance engineering.", icon: React.createElement(FaLaptopCode) },
];

export const projectsData = [
  { title: "E-Commerce Dashboard", desc: "A premium admin metrics suit built with interactive layouts and glassmorphic UI elements.", tech: ["React", "Tailwind", "Framer Motion"], image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80" },
  { title: "SaaS Landing Suite", desc: "An award-winning agency landing page optimized for conversion and micro-interactions.", tech: ["React", "Tailwind", "GSAP"], image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80" },
  { title: "Crypto Portfolio Tracker", desc: "Real-time market asset tracking with neon ambient glow charts.", tech: ["React", "Tailwind", "ChartJS"], image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=500&q=80" },
];

// اینیمیشنز کے گلوبل رولز
export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};