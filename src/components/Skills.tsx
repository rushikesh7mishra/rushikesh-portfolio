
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

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#101010] px-6 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-[#C6A15B]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#C6A15B]" />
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

        {/* 6 Cards - 3 Columns x 2 Rows */}
        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: (index % 3) * 0.1,
                }}
                className="group min-h-[220px] border-l border-[#C6A15B]/35 py-6 pl-6 pr-3 transition duration-300 hover:border-[#C6A15B]"
              >
                <div className="mb-7 flex items-center gap-4">
                  <Icon
                    size={22}
                    strokeWidth={1.6}
                    className="text-[#C6A15B] transition duration-300 group-hover:scale-110"
                  />

                  <h3 className="font-mono text-base font-bold tracking-wide text-[#F1E8D7]">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-start gap-2 font-mono text-sm leading-6 text-[#B7AA98] transition duration-300 hover:text-[#C6A15B]"
                    >
                      <span className="font-bold text-[#C6A15B]">&gt;</span>
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
