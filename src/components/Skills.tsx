
"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Server,
  Smartphone,
  Database,
  Cloud,
} from "lucide-react";

const skillGroups = [
  {
    title: "AI_AND_LLM",
    icon: BrainCircuit,
    skills: [
      "Generative AI",
      "LLMs",
      "AI Agents",
      "RAG",
      "Embeddings",
      "LangChain",
      "OpenAI API",
      "Speech-to-Text",
      "Text-to-Speech",
      "AI-Assisted Development",
      "Workflow Automation",
    ],
  },
  {
    title: "LANGUAGES",
    icon: Code2,
    skills: ["Python", "JavaScript", "TypeScript", "Dart"],
  },
  {
    title: "BACKEND",
    icon: Server,
    skills: [
      "FastAPI",
      "Node.js",
      "Express.js",
      "REST APIs",
      "WebSockets",
      "JWT Authentication",
      "Twilio",
    ],
  },
  {
    title: "FRONTEND_AND_MOBILE",
    icon: Smartphone,
    skills: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "React Native",
      "Expo",
      "Flutter",
    ],
  },
  {
    title: "DATABASES",
    icon: Database,
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Vector Databases",
    ],
  },
  {
    title: "DEVOPS_AND_TOOLS",
    icon: Cloud,
    skills: [
      "GitHub Actions",
      "CI/CD",
      "Vercel",
      "Render",
      "Git",
      "Postman",
      "Jira",
      "Agile",
      "Swagger",
      "Code Review",
    ],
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

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#101010] px-6 pt-12 pb-3 sm:pt-16 sm:pb-3"
    >
      {/* Animated Background Glow */}
      <motion.div
        animate={{
          opacity: [0.35, 0.75, 0.35],
          scale: [1, 1.15, 1],
          x: [0, -25, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-[#C6A15B]/[0.05] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-14"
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
              MY TECH STACK
            </span>
          </div>

          <h2 className="font-serif text-4xl font-semibold text-[#F1E8D7] sm:text-5xl lg:text-6xl">
            Skills & <span className="text-[#C6A15B]">Expertise.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-[#A99D8B]">
            Technologies, tools and engineering practices I use to
            build intelligent applications and scalable software systems.
          </p>
        </motion.div>

        {/* Skill Cards */}
        <motion.div
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.13,
              },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.3 },
                }}
                className="group relative min-h-[220px] border-l border-[#C6A15B]/35 py-6 pl-6 pr-3 transition-colors duration-500 hover:border-[#C6A15B]"
              >
                {/* Subtle Hover Glow */}
                <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#C6A15B]/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Category Heading */}
                <div className="mb-7 flex items-center gap-4">
                  <motion.div
                    whileHover={{
                      scale: 1.15,
                      rotate: 8,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon
                      size={22}
                      strokeWidth={1.6}
                      className="text-[#C6A15B]"
                    />
                  </motion.div>

                  <h3 className="font-mono text-base font-bold tracking-wide text-[#F1E8D7] transition-colors duration-300 group-hover:text-[#E8D3A2]">
                    {group.title}
                  </h3>
                </div>

                {/* Individual Skills */}
                <div className="flex flex-wrap gap-x-4 gap-y-3">
                  {group.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.35,
                        delay: skillIndex * 0.035,
                      }}
                      className="inline-flex cursor-default items-start gap-2 font-mono text-sm leading-6 text-[#B7AA98] transition-colors duration-300 hover:text-[#C6A15B]"
                    >
                      <span className="font-bold text-[#C6A15B]">
                        &gt;
                      </span>
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
