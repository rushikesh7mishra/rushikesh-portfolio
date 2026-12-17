
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  BrainCircuit,
  Layers3,
  Network,
  Cpu,
} from "lucide-react";

const roles = [
  "Forward Deployed Engineer",
  "Web & Mobile App Developer",
  "AI Application Engineer",
  "ERP Software Developer",
];

const stats = [
  { value: 2, suffix: "+", label: "Years Experience", icon: Network },
  { value: 8, suffix: "+", label: "Projects", icon: Layers3 },
  { value: 3, suffix: "+", label: "AI Solutions", icon: BrainCircuit },
  { value: 10, suffix: "+", label: "Technologies", icon: Cpu },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let frame = 0;
    const duration = 1200;
    const startTime = performance.now();

    const animate = (time: number) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(eased * value));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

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
      {/* Animated Background Glow */}
      <motion.div
        animate={{
          opacity: [0.5, 0.9, 0.5],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(198,161,91,0.09),transparent_38%)]"
      />

      {/* Background Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(198,161,91,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(198,161,91,0.7)_1px,transparent_1px)] [background-size:65px_65px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-2">

        {/* Left: Introduction */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10"
        >
          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="font-serif text-4xl font-semibold leading-tight tracking-tight text-[#F1E8D7] sm:text-5xl lg:text-6xl xl:text-[68px]"
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-[#E8D3A2] to-[#C6A15B] bg-clip-text text-transparent">
              Rushikesh Mishra.
            </span>
          </motion.h1>

          {/* Animated Designation */}
          <motion.div
            variants={itemVariants}
            className="mt-5 flex min-h-[42px] items-center overflow-hidden sm:min-h-[48px]"
          >
            <motion.span
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mr-3 h-7 w-[3px] rounded-full bg-[#C6A15B]"
            />

            <AnimatePresence mode="wait">
              <motion.p
                key={activeRole}
                initial={{ opacity: 0, y: 22, filter: "blur(5px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -22, filter: "blur(5px)" }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-xl font-semibold tracking-wide text-[#C6A15B] sm:text-2xl lg:text-[27px]"
              >
                {roles[activeRole]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Introduction */}
          <motion.div variants={itemVariants} className="mt-6 pl-1">
            <p className="text-base leading-8 text-[#D5C9B5] sm:text-lg">
              Building AI systems, intelligent agents and scalable web and
              mobile applications.
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-7 py-4 font-semibold text-[#101010] transition duration-300 hover:bg-[#E0C58D] hover:shadow-[0_0_30px_rgba(198,161,91,0.2)]"
            >
              View Projects
              <ArrowUpRight size={19} />
            </motion.a>

            <motion.a
              href="/Rushikesh_Mishra_Resume.pdf"
              download
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/70 px-7 py-4 font-medium text-[#E8D3A2] transition duration-300 hover:bg-[#C6A15B]/10"
            >
              <ArrowDownToLine size={18} />
              Download CV
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right: Animated AI Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            duration: 1.1,
            delay: 0.3,
            ease: "easeOut",
          }}
          className="relative mx-auto flex w-full max-w-[570px] items-center justify-center"
        >
          {/* Outer Glow */}
          <motion.div
            animate={{
              opacity: [0.4, 0.8, 0.4],
              scale: [0.95, 1.08, 0.95],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute h-[360px] w-[360px] rounded-full bg-[#C6A15B]/10 blur-[110px] sm:h-[450px] sm:w-[450px]"
          />

          {/* Rotating Orbit */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[85%] w-[85%] rounded-full border border-dashed border-[#C6A15B]/20"
          >
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#C6A15B] shadow-[0_0_12px_#C6A15B]" />
          </motion.div>

          {/* Brain Image */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative aspect-square w-full"
          >
            <Image
              src="/ai-neural-brain.png"
              alt="Golden artificial intelligence neural network visualization"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 550px"
              className="object-contain drop-shadow-[0_0_35px_rgba(198,161,91,0.14)]"
            />
          </motion.div>

          {/* Floating Specialization Card */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-8 left-2 rounded-xl border border-[#C6A15B]/30 bg-[#101010]/90 px-4 py-3 backdrop-blur-md sm:bottom-12 sm:left-0"
          >
            <p className="text-xs tracking-widest text-[#A99D8B]">
              SPECIALIZATION
            </p>
            <p className="mt-1 text-sm font-semibold text-[#C6A15B]">
              AI & LLM Engineering
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Professional Stats */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.12,
              delayChildren: 0.8,
            },
          },
        }}
        className="relative mx-auto mt-12 grid w-full max-w-7xl grid-cols-2 divide-x divide-y divide-[#C6A15B]/20 overflow-hidden rounded-2xl border border-[#C6A15B]/40 bg-[#151311]/80 sm:grid-cols-4 sm:divide-y-0"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <motion.div
              key={stat.label}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: "easeOut" as const },
                },
              }}
              whileHover={{
                backgroundColor: "rgba(198,161,91,0.06)",
                y: -3,
              }}
              className="flex items-center justify-center gap-3 px-4 py-6 transition-colors sm:py-7"
            >
              <Icon
                size={27}
                strokeWidth={1.5}
                className="hidden text-[#C6A15B] sm:block"
              />

              <div>
                <p className="font-serif text-3xl font-bold text-[#D6B16C] sm:text-4xl">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-1 text-xs text-[#B7AA98] sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 7, 0] }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{ color: "#C6A15B" }}
        className="relative mx-auto mt-9 flex items-center gap-2 text-xs tracking-[0.2em] text-[#8E806D]"
      >
        SCROLL TO EXPLORE
        <ArrowDownToLine size={14} />
      </motion.a>
    </section>
  );
}
