
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const headingVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const contentVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const paragraphVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#101010] px-6 pt-12 pb-3 sm:pt-16 sm:pb-3"
    >
      {/* Background Glow */}
      <motion.div
        animate={{
          opacity: [0.4, 0.8, 0.4],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-[#C6A15B]/[0.06] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16"
        >
          <div className="mb-5 flex items-center gap-3">
            <motion.span
              initial={{ width: 0 }}
              whileInView={{ width: 40 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-px bg-[#C6A15B]"
            />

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
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[430px]"
          >
            {/* Animated Gold Border */}
            <motion.div
              animate={{
                opacity: [0.35, 0.8, 0.35],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-4 -top-4 h-full w-full rounded-2xl border border-[#C6A15B]/50"
            />

            {/* Image Container */}
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ duration: 0.4 }}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#C6A15B]/30 bg-[#171512]"
            >
              <Image
                src="/profile.png"
                alt="Rushikesh Mishra - AI Full Stack Developer"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 430px"
                className="object-cover object-center transition-transform duration-1000 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/60 via-transparent to-transparent" />

              {/* Profile Name */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="absolute bottom-6 left-6"
              >
                <p className="font-serif text-2xl font-semibold text-[#F1E8D7]">
                  Rushikesh Mishra
                </p>

                <p className="mt-1 text-sm tracking-wide text-[#E8D3A2]">
                  AI & Full Stack Developer
                </p>
              </motion.div>
            </motion.div>

            {/* Image Decoration */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -bottom-5 -right-5 -z-10 h-32 w-32 rounded-full border border-[#C6A15B]/20"
            />
          </motion.div>

          {/* About Content */}
          <motion.div
            variants={contentVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.p
              variants={paragraphVariants}
              className="text-sm font-semibold tracking-[0.2em] text-[#C6A15B]"
            >
              WHO I AM
            </motion.p>

            <motion.h3
              variants={paragraphVariants}
              className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#F1E8D7] sm:text-4xl"
            >
              Building Software.
              <span className="text-[#C6A15B]">
                {" "}Exploring Intelligence.
              </span>
            </motion.h3>

            {/* Description */}
            <div className="mt-7 space-y-4 text-sm leading-7 text-[#B7AA98] sm:text-base">
              <motion.p variants={paragraphVariants}>
                I'm Rushikesh Mishra, a Full-Stack Software Developer with
                2+ years of professional experience building scalable web
                applications and enterprise solutions. Currently, I'm working
                at
                <span className="font-medium text-[#E8D3A2]">
                  {" "}Luckysam Software
                </span>
                , contributing to an ERP solution for
                <span className="font-medium text-[#E8D3A2]">
                  {" "}ITG Communications, USA.
                </span>
              </motion.p>

              <motion.p variants={paragraphVariants}>
                My work involves developing application modules, building
                REST APIs, database integration and delivering reliable
                software solutions. Alongside client projects, I also build
                independent applications and explore new technologies.
              </motion.p>

              <motion.p variants={paragraphVariants}>
                I'm actively involved in exploring
                <span className="font-medium text-[#E8D3A2]">
                  {" "}Large Language Models, AI Agents, Generative AI
                </span>
                {" "}and workflow automation, focusing on integrating
                intelligent capabilities into practical applications.
              </motion.p>

              <motion.p variants={paragraphVariants}>
                I'm passionate about combining software engineering with
                artificial intelligence and aim to build intelligent,
                scalable solutions that solve real-world problems.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
