import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200/60 py-10 text-center text-xs text-slate-400 relative z-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col gap-5">
        
        {/* Informasi Kontak Manual dengan Logo Statis */}
        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-slate-600 selection:bg-blue-100">
          
          {/* Email */}
          <div className="flex items-center gap-2">
            <FiMail className="text-sm text-slate-400" />
            <span className="text-slate-700 select-all font-medium">
              fachriwiryansyah26@gmail.com
            </span>
          </div>
          
          <div className="hidden md:inline text-slate-300">|</div>

          {/* LinkedIn */}
          <div className="flex items-center gap-2">
            <FiLinkedin className="text-sm text-slate-400" />
            <span className="text-slate-700 select-all font-medium">
              Muhammad Fachri Wiryansyah
            </span>
          </div>
          
          <div className="hidden md:inline text-slate-300">|</div>

          {/* GitHub */}
          <div className="flex items-center gap-2">
            <FiGithub className="text-sm text-slate-400" />
            <span className="text-slate-700 select-all font-medium">
              Fachri26
            </span>
          </div>

        </div>

        {/* Hak Cipta */}
        <p className="text-slate-400 mt-1">
          © {new Date().getFullYear()} Muhammad Fachri Wiryansyah. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;