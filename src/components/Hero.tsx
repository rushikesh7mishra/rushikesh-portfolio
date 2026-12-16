
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Code2,
  Layers3,
  Network,
  Cpu,
} from "lucide-react";

const roles = [
  "AI Full Stack Developer",
  "Generative AI Developer",
  "Python Backend Developer",
  "AI Application Engineer",
  "Full Stack Engineer",
];

const stats = [
  { value: "2+", label: "Years Experience", icon: Network },
  { value: "2+", label: "AI Products", icon: Layers3 },
  { value: "40+", label: "API Endpoints", icon: Code2 },
  { value: "10+", label: "Technologies", icon: Cpu },
];

export default function Hero() {
  const [activeRole, setActiveRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRole((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#101010] px-6 pb-12 pt-32"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(198,161,91,0.09),transparent_38%)]" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(198,161,91,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(198,161,91,0.7)_1px,transparent_1px)] [background-size:65px_65px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-2">

        {/* Left: Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >

          {/* Smaller Name */}
          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-[#F1E8D7] sm:text-5xl lg:text-6xl xl:text-[68px]">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-[#E8D3A2] to-[#C6A15B] bg-clip-text text-transparent">
              Rushikesh Mishra.
            </span>
          </h1>

          {/* Animated Designation */}
          <div className="mt-5 flex min-h-[42px] items-center overflow-hidden sm:min-h-[48px]">
            <span className="mr-3 h-7 w-[3px] rounded-full bg-[#C6A15B]" />

            <AnimatePresence mode="wait">
              <motion.p
                key={activeRole}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="text-xl font-semibold tracking-wide text-[#C6A15B] sm:text-2xl lg:text-[27px]"
              >
                {roles[activeRole]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Introduction */}
          <div className="mt-6 pl-1">
            <p className="text-base leading-8 text-[#D5C9B5] sm:text-lg">
              Building AI systems, intelligent agents and scalable web
              applications.
            </p>
          </div>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-full bg-[#C6A15B] px-7 py-4 font-semibold text-[#101010] transition duration-300 hover:bg-[#E0C58D] hover:shadow-[0_0_30px_rgba(198,161,91,0.2)]"
            >
              View Projects
              <ArrowUpRight size={19} />
            </a>

            <a
              href="/Rushikesh_Mishra_Resume.pdf"
              download
              className="inline-flex items-center gap-3 rounded-full border border-[#C6A15B]/70 px-7 py-4 font-medium text-[#E8D3A2] transition duration-300 hover:bg-[#C6A15B]/10"
            >
              <ArrowDownToLine size={18} />
              Download CV
            </a>
          </div>
        </motion.div>

        {/* Right: AI Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-[570px] items-center justify-center"
        >
          <div className="absolute h-[360px] w-[360px] rounded-full bg-[#C6A15B]/10 blur-[110px] sm:h-[450px] sm:w-[450px]" />

          <div className="relative aspect-square w-full">
            <Image
              src="/ai-neural-brain.png"
              alt="Golden artificial intelligence neural network visualization"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 550px"
              className="object-contain drop-shadow-[0_0_35px_rgba(198,161,91,0.14)]"
            />
          </div>

          <div className="absolute bottom-8 left-2 rounded-xl border border-[#C6A15B]/30 bg-[#101010]/90 px-4 py-3 backdrop-blur-md sm:bottom-12 sm:left-0">
            <p className="text-xs tracking-widest text-[#A99D8B]">
              SPECIALIZATION
            </p>
            <p className="mt-1 text-sm font-semibold text-[#C6A15B]">
              AI & LLM Engineering
            </p>
          </div>
        </motion.div>
      </div>

      {/* Professional Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative mx-auto mt-12 grid w-full max-w-7xl grid-cols-2 divide-x divide-y divide-[#C6A15B]/20 overflow-hidden rounded-2xl border border-[#C6A15B]/40 bg-[#151311]/80 sm:grid-cols-4 sm:divide-y-0"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="flex items-center justify-center gap-3 px-4 py-6 sm:py-7"
            >
              <Icon
                size={27}
                strokeWidth={1.5}
                className="hidden text-[#C6A15B] sm:block"
              />

              <div>
                <p className="font-serif text-3xl font-bold text-[#D6B16C] sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[#B7AA98] sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="relative mx-auto mt-9 flex items-center gap-2 text-xs tracking-[0.2em] text-[#8E806D] transition hover:text-[#C6A15B]"
      >
        SCROLL TO EXPLORE
        <ArrowDownToLine size={14} />
      </a>
    </section>
  );
}
