import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';

// تمام چھوٹے کمپوننٹس کی امپورٹ
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // سکرول کے مطابق مینو لنک ایکٹو کرنے کا لاجک
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'services', 'projects', 'contact'];
      const scrollPos = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="bg-[#09090b] text-white min-h-screen font-sans relative overflow-x-hidden selection:bg-purple-500 selection:text-white">
      
      {/* سکرین لوڈر */}
      <AnimatePresence>
        {loading && (
          <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-[#050508] flex flex-col justify-center items-center">
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }} className="w-16 h-16 border-4 border-t-purple-500 border-r-cyan-400 border-b-blue-600 border-l-transparent rounded-full shadow-neonPurple" />
            <h2 className="mt-6 text-xl tracking-widest font-bold bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">MURTAZA.DEV</h2>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ماؤس گلو افیکٹ */}
      <div className="hidden md:block fixed w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 opacity-20 blur-xl pointer-events-none z-50 transition-transform duration-75 -translate-x-1/2 -translate-y-1/2" style={{ left: `${mousePosition.x}px`, top: `${mousePosition.y}px` }} />

      {/* ٹاپ پروگریس بار */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 origin-left z-50" style={{ scaleX }} />

      {/* تمام کسٹم کمپوننٹس کا استعمال */}
      <Navbar activeSection={activeSection} scrollTo={scrollTo} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <Hero scrollTo={scrollTo} />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}