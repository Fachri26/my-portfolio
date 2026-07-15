import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import FeaturedProject from "./components/FeaturedProject";
import ProjectGallery from "./components/ProjectGallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import About from "./components/About";

function App() {
  return (
    <>
      <Navbar />

      <main className="pt-32">
        {/* 1. Bagian Atas/Tengah: Bersih dari seksi Contact */}
        <Hero />
        <About />
        <Skills />
        <FeaturedProject />
        <ProjectGallery />
        
        {/* 2. Pindahkan Seksi Contact Premium ke Sini (Paling Bawah Halaman) */}
        <Contact /> 
      </main>

      {/* 3. Footer minimalis untuk copyright saja */}
      <Footer />
    </>
  );
}

export default App;