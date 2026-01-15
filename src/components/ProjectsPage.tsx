"use client";

import { motion } from "framer-motion";
import { ArrowUp, Globe, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const projects = [
  {
    name: "DevStash",
    description:
      "Built a component library and sharing platform that lets developers save, tag, and publish reusable UI blocks with a clean preview flow. Focused on fast discovery and making remixing feel effortless.",
    role: "Product design · Full stack dev",
    tech: "React · Tailwind · Node · MongoDB · Cloudinary",
    liveUrl: "https://devstash.com",
    githubUrl: "https://github.com/ruex64/devstash",
    image: "/projects/devstash.png",
  },
  {
    name: "DevBlogs",
    description:
      "Built a markdown-first blog and docs workspace with Google auth and image uploads, designed for quick publishing and clean reading. Shipped with responsive layouts and production-ready deployment.",
    role: "Product design · Full stack dev",
    tech: "React · Firebase · Markdown · Cloudinary · Netlify",
    liveUrl: "https://devblogs.com",
    githubUrl: "https://github.com/ruex64/devblogs",
    image: "/projects/devblogs.png",
  },
];

export default function ProjectsPage() {
  return (
    <motion.main
      className="min-h-screen bg-[#0B0B0C] text-[#F2F5F7] overflow-hidden p-6 md:p-10 lg:p-12"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="min-h-[calc(100vh-3rem)] md:min-h-[calc(100vh-5rem)] lg:min-h-[calc(100vh-6rem)] flex flex-col lg:flex-row items-stretch gap-6 md:gap-8 lg:gap-12">
        {/* Left Content - Bordered Container */}
        <motion.div
          className="w-full lg:flex-1 border border-[#131416] rounded-lg p-6 md:p-10 lg:p-16 flex flex-col justify-between"
          variants={containerVariants}
        >
          <div className="max-w-lg">
            {/* Title */}
            <motion.h1
              className="font-[family-name:var(--font-raleway)] text-4xl md:text-5xl font-bold tracking-tight mb-10"
              variants={itemVariants}
            >
              Personal Projects
            </motion.h1>

            {/* Projects List */}
            <div className="space-y-10">
              {projects.map((project, index) => (
                <motion.div key={index} variants={itemVariants}>
                  {/* Project Name */}
                  <h2 className="font-[family-name:var(--font-raleway)] text-xl md:text-2xl font-semibold text-[#F25912] mb-3">
                    {project.name}
                  </h2>

                  {/* Description */}
                  <p className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/70 text-sm md:text-base leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Role */}
                  <div className="mb-3">
                    <span className="font-[family-name:var(--font-raleway)] text-[#F25912] text-sm">
                      Role
                    </span>
                    <p className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/80 text-sm">
                      {project.role}
                    </p>
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-6 mb-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#F2F5F7]/80 hover:text-[#F2F5F7] transition-colors"
                    >
                      <Globe className="w-4 h-4 text-[#F25912]" />
                      <span className="font-[family-name:var(--font-raleway)] text-sm">
                        Live
                      </span>
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#F2F5F7]/80 hover:text-[#F2F5F7] transition-colors"
                    >
                      <Github className="w-4 h-4 text-[#F25912]" />
                      <span className="font-[family-name:var(--font-raleway)] text-sm">
                        Github
                      </span>
                    </a>
                  </div>

                  {/* Tech Stack */}
                  <p className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/60 text-sm">
                    {project.tech}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <motion.div
            className="flex items-center justify-center mt-12 pt-8"
            variants={itemVariants}
          >
            <Link
              href="/experience"
              className="flex flex-col items-center gap-1 cursor-pointer group"
            >
              <span className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/80 group-hover:text-[#F2F5F7] transition-colors">
                Projects
              </span>
              <motion.div
                className="text-[#F25912]"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowUp className="w-5 h-5" />
              </motion.div>
            </Link>
          </motion.div>

          {/* Footer */}
          <motion.p
            className="mt-8 font-[family-name:var(--font-raleway)] text-[#F2F5F7]/40 text-xs"
            variants={itemVariants}
          >
            Designed and developed by{" "}
            <span className="text-[#F25912]">@ruex64</span>
          </motion.p>
        </motion.div>

        {/* Right Content - Project Screenshots (hidden on mobile) */}
        <motion.div
          className="hidden lg:flex flex-1 flex-col justify-center gap-6 lg:gap-8"
          variants={containerVariants}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="relative w-full h-48 md:h-56 lg:h-64 rounded-lg overflow-hidden"
              variants={imageVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={project.image}
                alt={`${project.name} screenshot`}
                fill
                className="object-cover object-top"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.main>
  );
}
