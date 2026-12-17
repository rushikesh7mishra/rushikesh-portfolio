
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  image?: string;
  technologies: string[];
  link: string | null;
  status: "LIVE" | "COMING SOON";
};

const projects: Project[] = [
  {
    number: "01",
    title: "AI Voice Receptionist",
    category: "AI / SAAS",
    description:
      "AI-powered voice automation platform for business calls and customer interactions.",
    highlights: [
      "Automated AI-powered business call handling",
      "Call history, phone numbers and campaign dashboard",
    ],
    image: "/projects/ai-voice.png",
    technologies: ["Python", "FastAPI", "Next.js", "Twilio"],
    link: "https://frontend-roan-kappa-33.vercel.app/dashboard",
    status: "LIVE",
  },
  {
    number: "02",
    title: "StarSathi",
    category: "AI / SAAS",
    description:
      "AI-powered Google review management and customer feedback platform.",
    highlights: [
      "QR-based customer review collection",
      "AI-powered review suggestions and feedback management",
    ],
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
    highlights: [
      "Word Ladder gameplay with progressive levels",
      "Interactive word puzzles and vocabulary challenges",
    ],
    image: "/projects/werdly.png",
    technologies: ["Flutter", "Firebase"],
    link: "https://play.google.com/store/apps/details?id=com.rushikesh.werdly&pcampaignid=web_share",
    status: "LIVE",
  },
  {
    number: "04",
    title: "Know India – Through Puzzles",
    category: "EDUCATIONAL GAME",
    description:
      "Explore India through interactive geography and puzzle-based gameplay.",
    highlights: [
      "Learn about Indian geography through puzzles",
      "Explore Indian landmarks and knowledge-based challenges",
    ],
    image: "/projects/know-india.png",
    technologies: ["Flutter", "Firebase"],
    link: "https://play.google.com/store/apps/details?id=com.rushikesh.knowindia&pcampaignid=web_share",
    status: "LIVE",
  },
  {
    number: "05",
    title: "DVCora",
    category: "UPCOMING PROJECT",
    description:
      "A new product currently in development. More details coming soon.",
    highlights: [],
    technologies: [],
    link: null,
    status: "COMING SOON",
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
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#101010] px-6 pt-12 pb-3 sm:pt-16 sm:pb-3"
    >
      {/* Background Glow */}
      <motion.div
        animate={{
          opacity: [0.3, 0.65, 0.3],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#C6A15B]/[0.05] blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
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

            <p className="text-xs font-semibold tracking-[0.3em] text-[#C6A15B]">
              SELECTED WORK
            </p>
          </div>

          <h2 className="font-serif text-4xl font-semibold text-[#F1E8D7] sm:text-5xl">
            Projects &{" "}
            <span className="text-[#C6A15B]">Creations.</span>
          </h2>
        </motion.div>

        {/* Project Grid */}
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
          viewport={{ once: true, amount: 0.08 }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.article
              key={project.number}
              variants={cardVariants}
              whileHover={{
                y: -7,
                transition: { duration: 0.3 },
              }}
              className="group relative overflow-hidden rounded-xl border border-[#C6A15B]/20 bg-[#141210] transition-colors duration-500 hover:border-[#C6A15B]/60 hover:shadow-[0_12px_40px_rgba(198,161,91,0.08)]"
            >
              {/* Image / Coming Soon Area */}
              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#141210]">

                {project.status === "COMING SOON" ? (
                  <motion.div
                    animate={{
                      opacity: [0.6, 1, 0.6],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,rgba(198,161,91,0.12),transparent_65%)]"
                  >
                    <motion.div
                      animate={{
                        y: [0, -8, 0],
                        rotate: [0, 8, -8, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Sparkles
                        size={34}
                        strokeWidth={1.3}
                        className="text-[#C6A15B]"
                      />
                    </motion.div>

                    <p className="font-serif text-3xl font-semibold tracking-[0.15em] text-[#C6A15B]">
                      COMING SOON
                    </p>

                    <span className="h-px w-16 bg-[#C6A15B]/50" />
                  </motion.div>
                ) : project.image ? (
                  <>
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/50 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-40" />
                  </>
                ) : null}

                {/* Status */}
                <span className="absolute right-4 top-4 rounded-full border border-[#C6A15B]/40 bg-[#101010]/90 px-3 py-1 font-mono text-[10px] text-[#C6A15B] backdrop-blur-md">
                  {project.status}
                </span>
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Category and Number */}
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-widest text-[#C6A15B]">
                    {project.category}
                  </span>

                  <span className="font-mono text-xs text-[#77716A] transition-colors duration-300 group-hover:text-[#C6A15B]">
                    {project.number}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-serif text-2xl font-semibold text-[#F1E8D7] transition-colors duration-300 group-hover:text-[#C6A15B]">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mt-3 min-h-[48px] text-sm leading-6 text-[#A99D8B]">
                  {project.description}
                </p>

                {/* Project Highlights */}
                {project.highlights.length > 0 && (
                  <div className="mt-5 space-y-3">
                    {project.highlights.map((point, index) => (
                      <motion.div
                        key={point}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.45,
                          delay: index * 0.12,
                        }}
                        className="flex items-start gap-2.5"
                      >
                        <CheckCircle2
                          size={15}
                          strokeWidth={1.7}
                          className="mt-0.5 shrink-0 text-[#C6A15B] transition-transform duration-300 group-hover:scale-110"
                        />

                        <p className="text-xs leading-5 text-[#B7AA98]">
                          {point}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Technologies */}
                {project.technologies.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ y: -3, scale: 1.04 }}
                        className="rounded border border-[#C6A15B]/20 px-2.5 py-1.5 font-mono text-[10px] text-[#B7AA98] transition-colors duration-300 hover:border-[#C6A15B]/60 hover:text-[#C6A15B]"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                )}

                {/* Footer */}
                <div className="mt-6 border-t border-[#C6A15B]/15 pt-4">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#C6A15B] transition-colors hover:text-[#E8D3A2]"
                    >
                      VIEW PROJECT

                      <motion.span
                        className="inline-flex"
                        whileHover={{ x: 4, y: -3 }}
                      >
                        <ArrowUpRight size={15} />
                      </motion.span>
                    </a>
                  ) : (
                    <span className="text-xs font-semibold tracking-wider text-[#C6A15B]">
                      IN DEVELOPMENT
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
