import { motion } from "framer-motion";

function Reveal({ children }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.7,
        ease: "easeOut"
      }}
      viewport={{
        once: true, // Animasi hanya berjalan sekali saat pertama kali di-scroll
        amount: 0.2 // Berjalan ketika 20% dari elemen sudah masuk ke layar
      }}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;