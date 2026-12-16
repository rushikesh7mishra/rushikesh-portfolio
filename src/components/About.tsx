
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const highlights = [
  { value: "2+", label: "Years of Experience" },
  { value: "40+", label: "APIs Developed" },
  { value: "2+", label: "Products Built" },
];

const skills = [
  "Python",
  "FastAPI",
  "Next.js",
  "React",
  "TypeScript",
  "LangChain",
  "OpenAI",
  "RAG",
  "PostgreSQL",
  "MongoDB",
  "React Native",
  "Twilio",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#101010] px-6 py-24 sm:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-[#C6A15B]/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#C6A15B]" />
            <span className="text-xs font-semibold tracking-[0.3em] text-[#C6A15B]">
              GET TO KNOW ME
            </span>
          </div>

          <h2 className="font-serif text-4xl font-semibold text-[#F1E8D7] sm:text-5xl lg:text-6xl">
            About <span className="text-[#C6A15B]">Me.</span>
          </h2>

          <p className="mt-4 max-w-xl text-base leading-7 text-[#A99D8B]">
            A little more about my journey, expertise and passion for technology.
          </p>
        </motion.div>

        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[430px]"
          >
            <div className="absolute -left-4 -top-4 h-full w-full rounded-2xl border border-[#C6A15B]/50" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#C6A15B]/30 bg-[#171512]">
              <Image
                src="/profile.png"
                alt="Rushikesh Mishra - AI Full Stack Developer"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 430px"
                className="object-cover object-center transition duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/60 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6">
                <p className="font-serif text-2xl font-semibold text-[#F1E8D7]">
                  Rushikesh Mishra
                </p>
                <p className="mt-1 text-sm tracking-wide text-[#E8D3A2]">
                  AI & Full Stack Developer
                </p>
              </div>
            </div>

            {/* Image decoration */}
            <div className="absolute -bottom-5 -right-5 -z-10 h-32 w-32 rounded-full border border-[#C6A15B]/20" />
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm font-semibold tracking-[0.2em] text-[#C6A15B]">
              WHO I AM
            </p>

            <h3 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#F1E8D7] sm:text-4xl">
              Turning Ideas Into
              <span className="text-[#C6A15B]"> Intelligent Solutions.</span>
            </h3>

            <div className="mt-7 space-y-5 text-base leading-8 text-[#B7AA98]">
              <p>
                I'm Rushikesh Mishra, an AI Full Stack Developer with 2+ years
                of experience building modern web applications, AI-powered
                products and intelligent automation solutions.
              </p>

              <p>
                My work focuses on combining Generative AI, Large Language
                Models, AI Agents and backend engineering to create practical
                solutions that solve real-world problems.
              </p>

              <p>
                From developing RAG-based applications and AI voice systems
                to building scalable APIs and full-stack platforms, I enjoy
                working across the entire product development lifecycle.
              </p>

              <p>
                I'm always exploring new technologies and looking for
                opportunities to build products that make technology more
                useful, accessible and intelligent.
              </p>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
