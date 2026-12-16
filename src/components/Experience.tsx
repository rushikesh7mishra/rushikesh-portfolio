
"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";

const experiences = [
  {
    period: "SEP 2025 — PRESENT",
    company: "Luckysam Software LLP",
    role: "Software Developer",
    description:
      "Building ERP mobile applications and AI-powered solutions for real-world business workflows.",
    achievements: [
      "Developed 5+ React Native ERP modules serving 300+ users, reducing manual data entry time by 40%.",
      "Built RAG-based AI agents using LangChain, FastAPI and Next.js, automating 2+ workflows for clients and saving 15+ hours weekly.",
      "Integrated AI-powered APIs into 3+ client products, with task turnaround under 10 seconds.",
      "Designed and optimized 40+ REST APIs and database queries, improving query response time by 35%.",
    ],
    technologies: [
      "REACT NATIVE",
      "PYTHON",
      "FASTAPI",
      "LANGCHAIN",
      "NEXT.JS",
      "MYSQL",
      "POSTGRESQL",
    ],
    current: true,
  },
  {
    period: "JUL 2024 — AUG 2025",
    company: "Baranwal Consultancy and Services",
    role: "Full Stack Developer",
    description:
      "Developed full-stack applications, contributed to mobile products and led engineering delivery.",
    achievements: [
      "Led a team of 6 developers, coordinating development and delivery of software projects.",
      "Built MERN stack and React Native applications with AI-powered features, improving user engagement by 60%.",
      "Implemented CI/CD pipelines using GitHub Actions and Docker, reducing deployment errors by 70%.",
      "Improved release time from 30 minutes to under 10 minutes and developed 30+ JWT-secured APIs.",
    ],
    technologies: [
      "MERN STACK",
      "REACT NATIVE",
      "NODE.JS",
      "EXPRESS.JS",
      "MONGODB",
      "DOCKER",
      "GITHUB ACTIONS",
      "JWT",
    ],
    current: false,
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#101010] px-6 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute left-0 top-1/4 h-80 w-80 rounded-full bg-[#C6A15B]/[0.04] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#C6A15B]" />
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

          {/* Vertical Timeline Line */}
          <div className="absolute bottom-8 left-[5px] top-2 w-px bg-[#C6A15B]/25 md:left-[5px]" />

          <div className="space-y-20">
            {experiences.map((experience, index) => (
              <motion.div
                key={experience.company}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="relative grid gap-7 pl-10 md:grid-cols-[260px_1fr] md:gap-12 md:pl-16"
              >
                {/* Timeline Dot */}
                <span
                  className={`absolute left-0 top-1 h-[11px] w-[11px] rounded-full border-2 border-[#101010] ${
                    experience.current
                      ? "bg-[#C6A15B] shadow-[0_0_15px_rgba(198,161,91,0.55)]"
                      : "bg-[#777777]"
                  }`}
                />

                {/* Left: Company and Date */}
                <div className="md:pt-0">
                  <p className="font-mono text-sm font-semibold tracking-wide text-[#C6A15B]">
                    {experience.period}
                  </p>

                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#F1E8D7]">
                    {experience.company}
                  </h3>

                  {experience.current && (
                    <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/30 px-3 py-1 text-[10px] font-semibold tracking-widest text-[#C6A15B]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C6A15B]" />
                      CURRENT ROLE
                    </span>
                  )}
                </div>

                {/* Right: Role and Achievements */}
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-[#F1E8D7] sm:text-3xl">
                    {experience.role}
                  </h3>

                  <p className="mt-4 text-base leading-7 text-[#A99D8B]">
                    {experience.description}
                  </p>

                  {/* Achievements */}
                  <div className="mt-8 space-y-4">
                    {experience.achievements.map((achievement) => (
                      <div
                        key={achievement}
                        className="flex items-start gap-4"
                      >
                        <span className="mt-0.5 text-lg text-[#C6A15B]">
                          →
                        </span>

                        <p className="text-sm leading-7 text-[#B7AA98] sm:text-base">
                          {achievement}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Technology Tags */}
                  <div className="mt-8 flex flex-wrap gap-2.5">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-[#C6A15B]/20 bg-[#C6A15B]/[0.04] px-3 py-2 font-mono text-[10px] tracking-wide text-[#B7AA98] transition duration-300 hover:border-[#C6A15B]/60 hover:text-[#C6A15B]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
