import { projects } from "../data/projects";
import Reveal from "./Reveal";

function ProjectGallery() {
  return (
    <Reveal>
      <section id="projects" className="py-32 bg-slate-50 relative z-10 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          <p className="text-blue-600 font-medium mb-4 tracking-wider uppercase text-sm">
            Projects
          </p>

          <h2 className="text-4xl font-bold text-slate-900 mb-16 tracking-tight">
            Other Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            {projects.map((project) => (
              <div
                key={project.title}
                className="
                  bg-white
                  rounded-3xl
                  overflow-hidden
                  border
                  border-slate-200
                  shadow-sm
                  
                  /* ====== STEP 3: HOVER PREMIUM EFFECT ====== */
                  hover:-translate-y-2
                  hover:shadow-2xl
                  hover:border-blue-300
                  
                  /* Transisi halus menyeluruh */
                  transition-all
                  duration-300
                  ease-out
                  group
                "
              >
                {/* MOCKUP BROWSER TOP BAR (Finishing Premium) */}
                <div className="bg-slate-100/80 px-4 py-3 border-b border-slate-200/60 flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-400 block"></span>
                  <span className="w-3 h-3 rounded-full bg-amber-400 block"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-400 block"></span>
                  <div className="h-4 w-40 bg-white rounded-md mx-auto opacity-40 text-[10px] flex items-center justify-center text-slate-400 select-none">
                    localhost:3000
                  </div>
                </div>

                {/* Gambar (Bisa Diklik & Terbuka di Tab Baru) */}
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="overflow-hidden bg-slate-100 aspect-video relative block"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </a>

                {/* Konten Teks */}
                <div className="p-8">
                  {/* Judul (Bisa Diklik & Terbuka di Tab Baru) */}
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-block mb-3"
                  >
                    <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 hover:underline transition-colors">
                      {project.title}
                    </h3>
                  </a>

                  {/* Keterangan/Teknologi */}
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {project.tech}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
    </Reveal>
  );
}

export default ProjectGallery;