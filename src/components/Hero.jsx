import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiLinkedin } from "react-icons/fi";
import {
  SiNodedotjs,
  SiDocker,
  SiMysql,
  SiLaravel,
} from "react-icons/si";
import { TbBrandKotlin } from "react-icons/tb";

function Hero() {
  // Optimasi sub-pixel antialiasing agar teks melayang tidak bergetar
  const textSmoothStyle = {
    WebkitFontSmoothing: "antialiased",
    MozOsxFontSmoothing: "grayscale",
    textRendering: "optimizeLegibility",
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-x-hidden pt-24 pb-16 lg:pt-32 bg-white"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-20 w-80 h-80 bg-cyan-300/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center w-full text-center lg:text-left">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-blue-600 font-medium mb-4 tracking-wider uppercase text-sm">Hello, I'm</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 leading-tight">
            Muhammad Fachri
            <br />
            Wiryansyah
          </h1>

          <h2 className="mt-6 text-2xl md:text-3xl font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent inline-block">
            Aspiring Software Engineer
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-600 max-w-xl mx-auto lg:mx-0">
            Informatics student passionate about building reliable software through
            web development, backend engineering, and mobile applications while continuously
            exploring modern technologies.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
            >
              View Projects
              <FiArrowRight />
            </a>

            <a
              href="/resume.pdf"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 text-slate-700 hover:border-blue-500 hover:text-blue-600 transition-all bg-white active:scale-95"
            >
              Download CV
              <FiDownload />
            </a>
          </div>

          {/* SOCIAL ICONS */}
          <div className="mt-8 flex gap-5 justify-center lg:justify-start">
            {/* Tautan GitHub tetap ada di sini untuk akses kode utama portfolio kamu */}
            <a href="https://github.com/Fachri26" target="_blank" rel="noreferrer" className="text-2xl text-slate-500 hover:text-blue-600 transition-colors">
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
            <a href="https://linkedin.com/in/muhammad-fachri-wiryansyah" target="_blank" rel="noreferrer" className="text-2xl text-slate-500 hover:text-blue-600 transition-colors">
              <FiLinkedin />
            </a>
          </div>
        </motion.div>

        {/* RIGHT IMAGE WITH FLOATING BADGES */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex justify-center"
        >
          <div className="relative select-none">
            {/* Glow Circle */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-3xl opacity-30 animate-pulse" />

            <img
              src="/profile.jpg"
              alt="Muhammad Fachri"
              className="relative w-72 h-72 object-cover rounded-full border-8 border-white shadow-2xl z-10"
            />

            {/* FLOATING TECH BADGES */}
            {/* 1. Node.js */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 left-6 bg-white rounded-2xl shadow-lg border border-slate-100 px-4 py-2 flex items-center gap-2 z-20 whitespace-nowrap transform-gpu will-change-transform"
            >
              <SiNodedotjs className="text-emerald-600 text-lg" />
              <span className="text-sm font-semibold text-slate-700" style={textSmoothStyle}>Node.js</span>
            </motion.div>

            {/* 2. Docker */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              className="absolute top-8 -right-8 bg-white rounded-2xl shadow-lg border border-slate-100 px-4 py-2 flex items-center gap-2 z-20 whitespace-nowrap transform-gpu will-change-transform"
            >
              <SiDocker className="text-blue-500 text-lg" />
              <span className="text-sm font-semibold text-slate-700" style={textSmoothStyle}>Docker</span>
            </motion.div>

            {/* 3. Kotlin (Menggantikan GitHub dengan Paket Tabler Icons yang Aman) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              className="absolute top-24 -left-16 bg-white rounded-2xl shadow-lg border border-slate-100 px-4 py-2 flex items-center gap-2 z-20 whitespace-nowrap transform-gpu will-change-transform"
            >
              <TbBrandKotlin className="text-purple-600 text-lg" />
              <span className="text-sm font-semibold text-slate-700" style={textSmoothStyle}>Kotlin</span>
            </motion.div>

            {/* 4. MySQL */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
              className="absolute bottom-8 -left-10 bg-white rounded-2xl shadow-lg border border-slate-100 px-4 py-2 flex items-center gap-2 z-20 whitespace-nowrap transform-gpu will-change-transform"
            >
              <SiMysql className="text-sky-600 text-lg" />
              <span className="text-sm font-semibold text-slate-700" style={textSmoothStyle}>MySQL</span>
            </motion.div>

            {/* 5. Laravel (Menggantikan RabbitMQ) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-12 -right-12 bg-white rounded-2xl shadow-lg border border-slate-100 px-4 py-2 flex items-center gap-2 z-20 whitespace-nowrap transform-gpu will-change-transform"
            >
              <SiLaravel className="text-red-600 text-lg" />
              <span className="text-sm font-semibold text-slate-700" style={textSmoothStyle}>Laravel</span>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;