"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Palette, Code, Rocket } from "lucide-react";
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
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

const skillsData = [
  {
    icon: Palette,
    title: "Design",
    skills: [
      "Figma · UI flows · Wireframes · Prototyping",
      "Design systems · Components",
    ],
  },
  {
    icon: Code,
    title: "Build",
    skills: [
      "React · TypeScript · JavaScript · Tailwind · Shadcn/ui",
      "Node.js · Express · MongoDB · REST APIs · Firebase Auth",
    ],
  },
  {
    icon: Rocket,
    title: "Ship",
    skills: [
      "Git · GitHub · CI/CD · Vercel · Netlify",
      "Docker · Cloudinary · Microsoft 365 Exchange · Domains and DNS",
    ],
  },
];

export default function SkillsPage() {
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
          className="w-full lg:flex-1 border border-[#131416] rounded-lg p-6 md:p-10 lg:p-16 flex flex-col justify-between min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-8rem)] lg:min-h-[calc(100vh-6rem)]"
          variants={containerVariants}
        >
          <div className="max-w-lg">
            {/* Title */}
            <motion.h1
              className="font-[family-name:var(--font-raleway)] text-4xl md:text-5xl font-bold tracking-tight mb-4"
              variants={itemVariants}
            >
              Skills & Tools
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/80 text-base md:text-lg mb-10"
              variants={itemVariants}
            >
              What I use to <span className="text-[#F25912]">D</span>esign,{" "}
              <span className="text-[#F25912]">B</span>uild and{" "}
              <span className="text-[#F25912]">S</span>hip projects!
            </motion.p>

            {/* Skills Sections */}
            <div className="space-y-8">
              {skillsData.map((section, index) => (
                <motion.div key={index} variants={itemVariants}>
                  {/* Section Header */}
                  <div className="flex items-center gap-2 mb-3">
                    <section.icon className="w-5 h-5 text-[#F25912]" />
                    <h2 className="font-[family-name:var(--font-raleway)] text-xl md:text-2xl font-semibold">
                      {section.title}
                    </h2>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-1 pl-7">
                    {section.skills.map((skillLine, skillIndex) => (
                      <p
                        key={skillIndex}
                        className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/70 text-sm md:text-base"
                      >
                        {skillLine}
                      </p>
                    ))}
                  </div>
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
              href="/experience"
              className="flex flex-col items-start gap-1 group cursor-pointer"
            >
              <span className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/80 group-hover:text-[#F2F5F7] transition-colors">
                Work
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
              href="/contact"
              className="flex flex-col items-start gap-1 group cursor-pointer"
            >
              <span className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/80 group-hover:text-[#F2F5F7] transition-colors">
                Contact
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

        {/* Right Content - Character Image (hidden on mobile) */}
        <motion.div
          className="hidden lg:flex flex-1 items-center justify-center"
          variants={imageVariants}
        >
          <div className="relative">
            {/* Ruex64 label */}
            <motion.span
              className="absolute -top-8 left-0 font-['Sansita_One'] italic text-xl md:text-2xl z-10"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <span className="text-[#F2F5F7]">Rue</span>
              <span className="text-[#F25912]">X</span>
              <span className="text-[#F2F5F7]">64</span>
            </motion.span>

            {/* Character image */}
            <div className="w-64 h-80 md:w-80 md:h-96 lg:w-[400px] lg:h-[520px] relative">
              <Image
                src="/character.png"
                alt="Ruex64 Character"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.main>
  );
}
