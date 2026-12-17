
"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    period: "SEP 2025 — PRESENT",
    company: "Luckysam Software LLP",
    role: "Software Developer",
    description:
      "Developing an enterprise ERP solution for ITG Communications, USA, with a focus on mobile application modules, business workflows and backend integrations.",
    achievements: [
      "Developed the driver and vehicle management module by analysing the existing system, understanding requirements, defining API endpoints and implementing the module using React Native CLI.",
      "Implemented the support ticket feature end to end, covering HR support for all users and general support for employees.",
      "Built the employee timesheet workflow, including clock-in, break management, clock-out and automatic timesheet submission during breaks and at clock-out.",
      "Collaborate on initiatives involving LLMs, AI agents and workflow automation alongside regular client development work.",
    ],
    technologies: [
      "REACT NATIVE CLI",
      "REST APIs",
      "ERP DEVELOPMENT",
      "API INTEGRATION",
      "WORKFLOW AUTOMATION",
      "LLMs",
      "AI AGENTS",
    ],
    current: true,
  },
  {
    period: "JUL 2024 — AUG 2025",
    company: "Baranwal Consultancy and Services",
    role: "Full Stack Developer",
    description:
      "Worked on a sports and turf management platform, developing web and mobile applications for managing players, trainers, managers and turf owners.",
    achievements: [
      "Planned the project, initiated development independently and later led a team of 6 developers throughout the development process.",
      "Developed the MERN-based web application and its backend, building REST APIs with JWT authentication.",
      "Built both frontend and backend functionality for the React Native mobile application.",
      "Integrated GitHub Actions into the project workflow to support development and deployment processes.",
    ],
    technologies: [
      "MERN STACK",
      "REACT",
      "REACT NATIVE",
      "NODE.JS",
      "EXPRESS.JS",
      "MONGODB",
      "JWT",
      "GITHUB ACTIONS",
    ],
    current: false,
  },
];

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
      staggerChildren: 0.13,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#101010] px-6 pt-12 pb-3 sm:pt-16 sm:pb-3"
    >
      {/* Animated Background Glow */}
      <motion.div
        animate={{
          opacity: [0.3, 0.65, 0.3],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-0 top-1/4 h-80 w-80 rounded-full bg-[#C6A15B]/[0.04] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-20"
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
              MY PROFESSIONAL JOURNEY
            </span>
          </div>

          <h2 className="font-serif text-4xl font-semibold text-[#F1E8D7] sm:text-5xl lg:text-6xl">
            Work <span className="text-[#C6A15B]">Experience.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#A99D8B]">
            My professional journey, the teams I've worked with and
            the products I've helped build.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute bottom-8 left-[5px] top-2 w-px bg-[#C6A15B]/35"
          />

          <div className="space-y-20">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.company}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                  ease: "easeOut",
                }}
                className="relative grid gap-7 pl-10 md:grid-cols-[260px_1fr] md:gap-12 md:pl-16"
              >
                {/* Timeline Dot */}
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.15 + 0.2,
                    type: "spring",
                    stiffness: 200,
                  }}
                  className={`absolute left-0 top-1 h-[11px] w-[11px] rounded-full border-2 border-[#101010] ${
                    experience.current
                      ? "bg-[#C6A15B] shadow-[0_0_15px_rgba(198,161,91,0.55)]"
                      : "bg-[#777777]"
                  }`}
                />

                {/* Left: Company and Date */}
                <motion.div
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.65,
                    delay: 0.15 + index * 0.1,
                  }}
                  className="md:pt-0"
                >
                  <p className="font-mono text-sm font-semibold tracking-wide text-[#C6A15B]">
                    {experience.period}
                  </p>

                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#F1E8D7]">
                    {experience.company}
                  </h3>
                </motion.div>

                {/* Right: Role and Achievements */}
                <motion.div
                  variants={contentVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                >
                  <motion.h3
                    variants={itemVariants}
                    className="text-2xl font-bold tracking-tight text-[#F1E8D7] sm:text-3xl"
                  >
                    {experience.role}
                  </motion.h3>

                  <motion.p
                    variants={itemVariants}
                    className="mt-4 text-base leading-7 text-[#A99D8B]"
                  >
                    {experience.description}
                  </motion.p>

                  {/* Achievements */}
                  <div className="mt-8 space-y-4">
                    {experience.achievements.map((achievement, achievementIndex) => (
                      <motion.div
                        key={achievement}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: 0.15 + achievementIndex * 0.1,
                        }}
                        whileHover={{ x: 4 }}
                        className="group flex items-start gap-4"
                      >
                        <span className="mt-0.5 text-lg text-[#C6A15B] transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>

                        <p className="text-sm leading-7 text-[#B7AA98] transition-colors duration-300 group-hover:text-[#E8D3A2] sm:text-base">
                          {achievement}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Technology Tags */}
                  <motion.div
                    variants={contentVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="mt-8 flex flex-wrap gap-2.5"
                  >
                    {experience.technologies.map((technology) => (
                      <motion.span
                        key={technology}
                        variants={{
                          hidden: { opacity: 0, scale: 0.9, y: 8 },
                          visible: {
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            transition: { duration: 0.4 },
                          },
                        }}
                        whileHover={{ y: -3, scale: 1.04 }}
                        className="cursor-default rounded-md border border-[#C6A15B]/20 bg-[#C6A15B]/[0.04] px-3 py-2 font-mono text-[10px] tracking-wide text-[#B7AA98] transition-colors duration-300 hover:border-[#C6A15B]/60 hover:text-[#C6A15B]"
                      >
                        {technology}
                      </motion.span>
                    ))}
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
