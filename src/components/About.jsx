import { motion } from "framer-motion";
import Reveal from "./Reveal";

function About() {
  // Variasi animasi untuk kartu statistik agar muncul bergantian (staggered)
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.15, // Jeda waktu kemunculan antar kartu
        ease: "easeOut"
      }
    })
  };

  return (
    <Reveal>
      <section id="about" className="py-32 bg-slate-50 relative z-10">
        {/* Kontainer Utama mematoki lebar maksimal agar semua konten sejajar */}
        <div className="max-w-6xl mx-auto px-6">

          {/* Bagian Teks Utama */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="text-blue-600 font-semibold mb-4 tracking-wider uppercase text-sm">
              About Me
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight">
              Learning, building,<br />and solving problems.
            </h2>

            <p className="text-lg text-slate-600 leading-8 max-w-3xl">
              I am an Informatics student at Universitas Pembangunan Nasional Veteran
              Jakarta with a strong passion for software engineering and continuous
              learning. I enjoy building reliable software across web development, backend
              systems, and mobile applications while exploring modern technologies such as
              cloud infrastructure and DevOps. Through academic activities, organizational
              experiences, and personal projects, I continuously strengthen my technical
              skills and problem solving abilities. I am detail oriented, enjoy tackling
              challenging problems, and always eager to learn new technologies to build
              meaningful and impactful software solutions.
            </p>
          </motion.div>

          {/* Bagian Grid Statistik - Sekarang berada di DALAM Container pembatas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            
            {/* Kartu 1: Projects Completed */}
            <motion.div
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={cardVariants}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200/60 hover:border-blue-500/30 transition-colors duration-300"
            >
              <h3 className="text-4xl font-extrabold text-blue-600">
                10+
              </h3>
              <p className="text-slate-600 font-medium mt-2">
                Projects Completed
              </p>
            </motion.div>

            {/* Kartu 2: Technologies Used */}
            <motion.div
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={cardVariants}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200/60 hover:border-blue-500/30 transition-colors duration-300"
            >
              <h3 className="text-4xl font-extrabold text-blue-600">
                12+
              </h3>
              <p className="text-slate-600 font-medium mt-2">
                Technologies & Tools
              </p>
            </motion.div>

            {/* Kartu 3: Years of Learning */}
            <motion.div
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={cardVariants}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200/60 hover:border-blue-500/30 transition-colors duration-300"
            >
              <h3 className="text-4xl font-extrabold text-blue-600">
                2+
              </h3>
              <p className="text-slate-600 font-medium mt-2">
                Years of Learning
              </p>
            </motion.div>

          </div>

        </div> {/* Penutup container dipindahkan ke sini */}
      </section>
    </Reveal>
  );
}

export default About;