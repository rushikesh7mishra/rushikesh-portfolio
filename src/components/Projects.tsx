
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "AI Voice Receptionist",
    category: "AI / SAAS",
    description:
      "AI-powered voice automation platform for business calls and customer interactions.",
    image: "/projects/ai-voice.png",
    technologies: ["Python", "FastAPI", "Next.js", "Twilio"],
    link: null,
    status: "COMPLETED",
  },
  {
    number: "02",
    title: "StarSathi",
    category: "AI / SAAS",
    description:
      "AI-powered Google review management and customer feedback platform.",
    image: "/projects/starsathi.png",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://starsathi.com",
    status: "LIVE",
  },
  {
    number: "03",
    title: "Werdly",
    category: "WORD PUZZLE GAME",
    description:
      "A Word Ladder game featuring progressive levels and daily challenges.",
    image: "/projects/werdly.png",
    technologies: ["Flutter", "Firebase"],
    link: null,
    status: "BUILT",
  },
  {
    number: "04",
    title: "Know India – Through Puzzles",
    category: "EDUCATIONAL GAME",
    description:
      "Explore India through interactive geography and puzzle-based gameplay.",
    image: "/projects/know-india.png",
    technologies: ["Flutter", "Firebase"],
    link: null,
    status: "BUILT",
  },
  {
    number: "05",
    title: "DVCora",
    category: "UPCOMING PROJECT",
    description:
      "A new product currently in development. More details coming soon.",
    technologies: [],
    link: null,
    status: "COMING SOON",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#101010] px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-14">
          <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-[#C6A15B]">
            SELECTED WORK
          </p>

          <h2 className="font-serif text-4xl font-semibold text-[#F1E8D7] sm:text-5xl">
            Projects & <span className="text-[#C6A15B]">Creations.</span>
          </h2>
        </div>

        {/* Project Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: (index % 3) * 0.1,
              }}
              className="group overflow-hidden rounded-xl border border-[#C6A15B]/20 bg-[#141210] transition duration-300 hover:-translate-y-1 hover:border-[#C6A15B]/60"
            >
              {/* Image / Coming Soon Area */}
              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#141210]">

                {project.status === "COMING SOON" ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,rgba(198,161,91,0.09),transparent_65%)]">
                    <Sparkles
                      size={32}
                      strokeWidth={1.3}
                      className="text-[#C6A15B]"
                    />

                    <p className="font-serif text-3xl font-semibold tracking-[0.15em] text-[#C6A15B]">
                      COMING SOON
                    </p>

                    <span className="h-px w-16 bg-[#C6A15B]/50" />
                  </div>
                ) : (
                  <>
                    <Image
                      src={project.image!}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/40 to-transparent" />
                  </>
                )}

                {/* Status */}
                <span className="absolute right-4 top-4 rounded-full border border-[#C6A15B]/40 bg-[#101010]/90 px-3 py-1 font-mono text-[10px] text-[#C6A15B]">
                  {project.status}
                </span>
              </div>

              {/* Project Content */}
              <div className="p-6">

                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-widest text-[#C6A15B]">
                    {project.category}
                  </span>

                  <span className="font-mono text-xs text-[#77716A]">
                    {project.number}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-[#F1E8D7] transition group-hover:text-[#C6A15B]">
                  {project.title}
                </h3>

                <p className="mt-3 min-h-[48px] text-sm leading-6 text-[#A99D8B]">
                  {project.description}
                </p>

                {/* Technologies */}
                {project.technologies.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#C6A15B]/20 px-2.5 py-1.5 font-mono text-[10px] text-[#B7AA98]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Footer */}
                <div className="mt-6 border-t border-[#C6A15B]/15 pt-4">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#C6A15B] transition hover:text-[#E8D3A2]"
                    >
                      VIEW PROJECT
                      <ArrowUpRight size={15} />
                    </a>
                  ) : project.status === "COMING SOON" ? (
                    <span className="text-xs font-semibold tracking-wider text-[#C6A15B]">
                      IN DEVELOPMENT
                    </span>
                  ) : (
                    <span className="text-xs tracking-wider text-[#8E806D]">
                      PERSONAL PROJECT
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
