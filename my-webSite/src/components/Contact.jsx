import React from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 mx-auto rounded-full" />
      </div>
      <div className="grid md:grid-cols-5 gap-12">
        <div className="md:col-span-2 space-y-6">
          <h3 className="text-2xl font-bold">Let's collaborate</h3>
          <p className="text-gray-400 text-sm">
            Have a brilliant idea or looking for a frontend developer? Reach out
            through direct channels.
          </p>
          <div className="space-y-4 text-sm text-gray-300">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
                <FaEnvelope />
              </div>
              <span>m.h.murtazakhan10@gmail.com</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-xl bg-purple-400/10 border border-purple-400/20 flex items-center justify-center text-purple-400">
                <FaPhone />
              </div>
              <span>+92 371 3024990</span>
            </div>
          </div>
        </div>
        <div className="md:col-span-3 p-8 rounded-3xl bg-white/[0.01] border border-white/10 backdrop-blur-md">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-cyan-400"
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-cyan-400"
                required
              />
            </div>
            <textarea
              placeholder="Message"
              rows="4"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-cyan-400 resize-none"
              required
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 rounded-xl font-bold shadow-neonCyan"
            >
              Send Message
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
}
