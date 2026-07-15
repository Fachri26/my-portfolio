import Reveal from "./Reveal";

function FeaturedProject() {
  return (
    <Reveal>
      <section id="featured" className="py-32 bg-slate-50 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          
          <p className="text-blue-600 font-medium mb-4 tracking-wider uppercase text-sm">
            Featured Project
          </p>

          <h2 className="text-4xl font-bold text-slate-900 mb-16 tracking-tight">
            Smart City Environmental Health Surveillance System
          </h2>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* ====== IMAGE CONTAINER DENGAN HOVER EFFECT PREMIUM & BROWSER MOCKUP ====== */}
            <div 
              className="
                bg-white 
                rounded-3xl 
                overflow-hidden 
                border 
                border-slate-200 
                shadow-md 
                
                /* Efek Premium Step 3 */
                hover:-translate-y-2 
                hover:shadow-2xl 
                hover:border-blue-300 
                transition-all 
                duration-300 
                ease-out
                group
              "
            >
              {/* Mockup Browser Top Bar */}
              <div className="bg-slate-100/80 px-4 py-3 border-b border-slate-200/60 flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-400 block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-400 block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-400 block"></span>
                <div className="h-4 w-40 bg-white rounded-md mx-auto opacity-40 text-[10px] flex items-center justify-center text-slate-400 select-none">
                  localhost:3000
                </div>
              </div>

              {/* Box Gambar */}
              <div className="overflow-hidden bg-slate-100 aspect-video relative">
                <img
                  src="/projects/smartcity.jpg"
                  alt="Smart City"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                />
              </div>
            </div>

            {/* SISI KANAN: DESKRIPSI TEKS */}
            <div>
              <p className="text-slate-600 leading-relaxed mb-8 text-base">
                A microservices-based IoT platform that fuses ambient air quality data with
                wearable heart rate metrics during active sessions. It utilizes predictive Machine
                Learning models to analyze and estimate potential lung degradation based on environmental exposure.
              </p>

              {/* ====== TECH STACK (SUDAH DIRAPIKAN) ====== */}
              <div className="flex flex-wrap gap-3 mb-10">
                {[
                  "Node.js",
                  "Laravel",
                  "Python Flask",
                  "Machine Learning",
                  "Docker",
                  "Kubernetes",
                  "RabbitMQ",
                  "Node-RED",
                  "MQTT",
                  "MySQL",
                  "NevaCloud VPS"
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-semibold text-sm border border-blue-100/50"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* ====== AKSI/TOMBOL LINKS ====== */}
              <div className="flex flex-wrap items-center gap-4">
                {/* Tombol GitHub Utama */}
                <a
                  href="https://github.com/exfRiendd/Nocturnal-poison-platform-kelompok5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex 
                    items-center 
                    gap-3 
                    bg-slate-900 
                    text-white 
                    px-6 
                    py-3.5 
                    rounded-2xl 
                    font-medium 
                    text-sm 
                    shadow-sm 
                    hover:bg-blue-600 
                    hover:shadow-lg 
                    hover:shadow-blue-500/20 
                    -translate-y-0 
                    hover:-translate-y-0.5 
                    transition-all 
                    duration-200 
                    ease-out
                  "
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.646.64.699 1.026 1.592 1.026 2.683 0 3.842-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  View on GitHub
                </a>

                {/* Tombol Wokwi 1: Air Sensor */}
                <a
                  href="https://wokwi.com/projects/467502118326201345"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex 
                    items-center 
                    gap-2 
                    bg-white 
                    text-slate-700 
                    border 
                    border-slate-200 
                    px-5 
                    py-3.5 
                    rounded-2xl 
                    font-medium 
                    text-sm 
                    shadow-sm 
                    hover:bg-slate-50 
                    hover:border-slate-300
                    hover:text-blue-600
                    -translate-y-0 
                    hover:-translate-y-0.5 
                    transition-all 
                    duration-200 
                    ease-out
                  "
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  IoT Air Sensor
                </a>

                {/* Tombol Wokwi 2: Wearable */}
                <a
                  href="https://wokwi.com/projects/467502125118877697"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex 
                    items-center 
                    gap-2 
                    bg-white 
                    text-slate-700 
                    border 
                    border-slate-200 
                    px-5 
                    py-3.5 
                    rounded-2xl 
                    font-medium 
                    text-sm 
                    shadow-sm 
                    hover:bg-slate-50 
                    hover:border-slate-300
                    hover:text-blue-600
                    -translate-y-0 
                    hover:-translate-y-0.5 
                    transition-all 
                    duration-200 
                    ease-out
                  "
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  IoT Wearable
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default FeaturedProject;