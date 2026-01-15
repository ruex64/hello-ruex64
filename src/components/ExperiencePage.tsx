"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowDown, ArrowRight, Globe } from "lucide-react";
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
    name: "Bio Regenix",
    description:
      "Built a focused booking experience for wellness sessions that reduced manual coordination and made it easier for clients to discover, book, and manage packages online.",
    role: "Product design · Frontend dev · Integration",
    tech: "React · Tailwind · ShadCN · Firebase",
    liveUrl: "https://bioregenix.com",
    image: "/projects/bioregenix.png",
  },
  {
    name: "Genesys Strategy Group",
    description:
      "Designed and built a consulting site that captures qualified leads, streamlines discovery calls, and anchors the brand as a strategy partner for small and mid sized businesses.",
    role: "Branding · UX strategy · Full stack dev",
    tech: "React · Tailwind · ShadCN · Firebase",
    liveUrl: "https://genesysstrategy.com",
    image: "/projects/genesys.png",
  },
];

export default function ExperiencePage() {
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
              Freelancing Projects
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
                  <div className="mb-2">
                    <span className="font-[family-name:var(--font-raleway)] text-[#F25912] text-sm">
                      Role
                    </span>
                    <p className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/80 text-sm">
                      {project.role}
                    </p>
                  </div>

                  {/* Live Link */}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#F2F5F7]/80 hover:text-[#F2F5F7] transition-colors mb-2"
                  >
                    <Globe className="w-4 h-4 text-[#F25912]" />
                    <span className="font-[family-name:var(--font-raleway)] text-sm">
                      Live
                    </span>
                  </a>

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
            className="flex items-center justify-between mt-12 pt-8"
            variants={itemVariants}
          >
            <Link
              href="/about"
              className="flex flex-col items-start gap-1 group cursor-pointer"
            >
              <span className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/80 group-hover:text-[#F2F5F7] transition-colors">
                About
              </span>
              <motion.div
                className="text-[#F25912]"
                whileHover={{ x: -4 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowLeft className="w-5 h-5" />
              </motion.div>
            </Link>

            <Link
              href="/projects"
              className="flex flex-col items-center gap-1 cursor-pointer group"
            >
              <span className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/80 group-hover:text-[#F2F5F7] transition-colors">
                Personal Projects
              </span>
              <motion.div
                className="text-[#F25912]"
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown className="w-5 h-5" />
              </motion.div>
            </Link>

            <Link
              href="/skills"
              className="flex flex-col items-start gap-1 group cursor-pointer"
            >
              <span className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/80 group-hover:text-[#F2F5F7] transition-colors">
                Skills
              </span>
              <motion.div
                className="text-[#F25912]"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight className="w-5 h-5" />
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
