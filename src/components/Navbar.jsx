import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiMenu, FiX } from "react-icons/fi";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 px-4 md:px-0"
    >
      {/* Pembungkus luar untuk menjaga keselarasan tata letak dengan menu mobile */}
      <div className="max-w-6xl mx-auto mt-5 relative">
        
        {/* 
          NAVBAR UTAMA: Menggunakan 'overflow-hidden' kembali.
          Garis gradasi diatur via 'after:' dan dijamin melengkung sempurna tanpa bocor.
        */}
        <nav className="px-6 py-4 flex items-center justify-between rounded-2xl bg-white/70 backdrop-blur-xl border border-slate-200/80 shadow-lg relative overflow-hidden after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-gradient-to-r after:from-blue-500 after:via-cyan-400 after:to-amber-400">
          
          {/* Logo */}
          <a href="#home" className="text-xl font-bold text-slate-900">
            Fachri<span className="text-blue-600">.</span>
          </a>

          {/* Navigation Desktop */}
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-blue-600 transition">About</a>
            <a href="#skills" className="hover:text-blue-600 transition">Skills</a>
            <a href="#featured" className="hover:text-blue-600 transition">Projects</a>
            <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
          </div>

          {/* Social Desktop */}
          <div className="hidden md:flex gap-4">
            <a href="https://github.com/Fachri26" target="_blank" rel="noreferrer" className="text-slate-600 hover:text-blue-600 transition">
              <FiGithub className="text-lg" />
            </a>
            <a href="https://linkedin.com/in/muhammad-fachri-wiryansyah" target="_blank" rel="noreferrer" className="text-slate-600 hover:text-blue-600 transition">
              <FiLinkedin className="text-lg" />
            </a>
            <a href="mailto:fachriwiryansyah26@gmail.com" className="text-slate-600 hover:text-blue-600 transition">
              <FiMail className="text-lg" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl text-slate-700 p-1 focus:outline-none z-50 relative"
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </nav>

        {/* 
          MOBILE DROPDOWN MENU (DIPINDAHKAN KE LUAR <nav>):
          Sekarang bebas muncul penuh tanpa takut terpotong oleh overflow-hidden.
        */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 w-full mt-2 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-xl p-6 flex flex-col gap-5 md:hidden z-40"
            >
              <div className="flex flex-col gap-4 text-center text-slate-700 font-medium">
                <a href="#about" onClick={() => setIsOpen(false)} className="py-2 hover:text-blue-600 transition border-b border-slate-50">About</a>
                <a href="#skills" onClick={() => setIsOpen(false)} className="py-2 hover:text-blue-600 transition border-b border-slate-50">Skills</a>
                <a href="#featured" onClick={() => setIsOpen(false)} className="py-2 hover:text-blue-600 transition border-b border-slate-50">Projects</a>
                <a href="#contact" onClick={() => setIsOpen(false)} className="py-2 hover:text-blue-600 transition">Contact</a>
              </div>
              
              <div className="flex justify-center gap-6 pt-4 border-t border-slate-100">
                <a href="https://github.com/Fachri26" target="_blank" rel="noreferrer" className="text-2xl text-slate-600 hover:text-blue-600"><FiGithub /></a>
                <a href="https://linkedin.com/in/muhammad-fachri-wiryansyah" target="_blank" rel="noreferrer" className="text-2xl text-slate-600 hover:text-blue-600"><FiLinkedin /></a>
                <a href="mailto:fachriwiryansyah26@gmail.com" className="text-2xl text-slate-600 hover:text-blue-600"><FiMail /></a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.header>
  );
}

export default Navbar;