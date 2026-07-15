import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import Reveal from "./Reveal";

function Contact() {
  return (
    <Reveal>
      <section id="contact" className="py-32 bg-slate-50 relative z-10">
        <div className="max-w-3xl mx-auto px-6 text-center">

          <p className="text-blue-600 font-medium mb-4 tracking-wider uppercase text-sm">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Let's Connect
          </h2>

          <p className="text-slate-600 text-lg leading-relaxed mb-12 max-w-xl mx-auto">
            I'm always open to discussions, collaborations, and opportunities. 
            Feel free to reach out through any of the platforms below!
          </p>

          {/* Ikon Sosial dengan Efek Hover Premium Step 3 */}
          <div className="flex justify-center gap-6">
            {[
              { icon: FiMail, url: "mailto:fachriwiryansyah26@gmail.com", label: "Email" },
              { icon: FiLinkedin, url: "https://linkedin.com/in/muhammad-fachri-wiryansyah", label: "LinkedIn" },
              { icon: FiGithub, url: "https://github.com/Fachri26", label: "GitHub" }
            ].map((platform, idx) => {
              const Icon = platform.icon;
              return (
                <a
                  key={idx}
                  href={platform.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={platform.label}
                  className="
                    p-4 
                    bg-white 
                    rounded-2xl 
                    text-2xl 
                    text-slate-600 
                    border 
                    border-slate-200 
                    shadow-sm 
                    
                    /* Hover Premium */
                    hover:-translate-y-1.5 
                    hover:shadow-lg 
                    hover:border-blue-300 
                    hover:text-blue-600 
                    
                    transition-all 
                    duration-300 
                    ease-out
                  "
                >
                  <Icon />
                </a>
              );
            })}
          </div>

        </div>
      </section>
    </Reveal>
  );
}

export default Contact;