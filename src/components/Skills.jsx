import { useRef, useState, useEffect, useMemo } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { skills } from "../data/skills";
import Reveal from "./Reveal";

// Import ikon dari paket SI (Simple Icons)
import {
  SiJavascript,
  SiPhp,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiLaravel,
  SiFlask,
  SiReact,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiKubernetes,
  SiGit,
  SiRabbitmq,
} from "react-icons/si";

// 🌟 SOLUSI AMAN: Menggunakan FontAwesome6 untuk Java & Tabler Icons untuk Kotlin
import { FaJava } from "react-icons/fa6";
import { TbBrandKotlin } from "react-icons/tb";
import { FiServer } from "react-icons/fi";

const iconComponents = {
  // Languages
  javascript: SiJavascript,
  php: SiPhp,
  python: SiPython,
  java: FaJava,          // 👈 Menggunakan FaJava (dari fa6)
  kotlin: TbBrandKotlin, // 👈 Menggunakan TbBrandKotlin (dari tb)

  // Frameworks & Technologies
  nodejs: SiNodedotjs,
  express: SiExpress,
  laravel: SiLaravel,
  flask: SiFlask,
  react: SiReact,
  api: FiServer,
  rabbitmq: SiRabbitmq,

  // Infrastructure & Data
  docker: SiDocker,
  kubernetes: SiKubernetes,
  git: SiGit,
  mysql: SiMysql,
  postgres: SiPostgresql,
  mongodb: SiMongodb,
};

const ITEM_HEIGHT = 84;

// ==========================================
// KOMPONEN KOLOM INTERAKTIF
// ==========================================
function InteractiveSmoothColumn({ categoryGroup, duration }) {
  const items = categoryGroup.items || [];
  const totalHeight = items.length * ITEM_HEIGHT;

  const duplicatedItems = useMemo(
    () => [...items, ...items, ...items],
    [items]
  );

  const y = useMotionValue(-totalHeight);
  const controlsRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const startAnimation = (currentY) => {
    controlsRef.current?.stop();

    const targetY = -totalHeight * 2;
    const remainingDistance = Math.abs(targetY - currentY);
    const currentDuration =
      (remainingDistance / totalHeight) * duration || duration;

    controlsRef.current = animate(y, targetY, {
      ease: "linear",
      duration: currentDuration,
      onComplete: () => {
        y.set(-totalHeight);
        startAnimation(-totalHeight);
      },
    });
  };

  useEffect(() => {
    if (isHovered) {
      controlsRef.current?.stop();
    } else {
      startAnimation(y.get());
    }

    return () => controlsRef.current?.stop();
  }, [isHovered, duration]);

  const handleDragEnd = () => {
    let currentY = y.get();

    if (currentY > -totalHeight / 2) {
      currentY -= totalHeight;
    } else if (currentY < -totalHeight * 2.5) {
      currentY += totalHeight;
    }

    y.set(currentY);
    setIsHovered(false);
  };

  return (
    <div className="flex flex-col items-center w-full select-none">
      {/* Category */}
      <h3 className="text-base font-bold text-slate-400 uppercase tracking-wider text-center mb-6">
        {categoryGroup.category}
      </h3>

      <div
        className="w-full h-[340px] bg-slate-50/40 border border-slate-100 rounded-3xl overflow-hidden relative p-3"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
        }}
      >
        <motion.div
          style={{ y }}
          drag="y"
          dragConstraints={{
            top: -totalHeight * 2.5,
            bottom: -totalHeight / 2,
          }}
          dragElastic={0.1}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          onDragStart={() => setIsHovered(true)}
          onDragEnd={handleDragEnd}
          className="absolute left-0 right-0 px-3 flex flex-col gap-3 cursor-grab active:cursor-grabbing"
        >
          {duplicatedItems.map((item, idx) => {
            const IconComponent = iconComponents[item.iconId] || FiServer;

            return (
              <div
                key={idx}
                className="
                  flex items-center gap-4
                  h-[72px]
                  px-5
                  py-4
                  bg-white
                  border border-blue-500/30
                  rounded-2xl
                  shadow-sm
                  pointer-events-none
                "
              >
                <IconComponent className="text-2xl text-blue-600 flex-shrink-0" />

                <span
                  className="font-bold text-sm text-slate-800 transform-gpu"
                  style={{
                    WebkitFontSmoothing: "antialiased",
                    MozOsxFontSmoothing: "grayscale",
                    textRendering: "optimizeLegibility",
                    willChange: "transform",
                  }}
                >
                  {item.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================
function Skills() {
  return (
    <Reveal>
      <section
        id="skills"
        className="relative z-10 overflow-hidden bg-white py-32"
      >
        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="text-center md:text-left mb-16">
            <p className="text-sm font-medium uppercase tracking-wider text-blue-600 mb-4">
              Skills & Tech Stack
            </p>

            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
              Technologies I Use
            </h2>
          </div>

          {/* Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skills.map((categoryGroup, index) => (
              <InteractiveSmoothColumn
                key={index}
                categoryGroup={categoryGroup}
                duration={
                  index === 0
                    ? 18
                    : index === 1
                    ? 24
                    : 21
                }
              />
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export default Skills;