"use client";

import { motion } from "framer-motion";
import { Instagram, Github, Linkedin, ArrowRight } from "lucide-react";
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
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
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

const socialLinks = [
  {
    icon: Instagram,
    label: "Instagram",
    handle: "@ruex64",
    href: "https://instagram.com/ruex64",
  },
  {
    icon: Github,
    label: "Github",
    handle: "@ruex64",
    href: "https://github.com/ruex64",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    handle: "@ruex64",
    href: "https://linkedin.com/in/ruex64",
  },
  {
    label: "Behance",
    handle: "@ruex64",
    href: "https://behance.net/ruex64",
    customIcon: true,
  },
];

export default function HomePage() {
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
          <div className="max-w-xl">
            {/* Name */}
            <motion.h1
              className="font-[family-name:var(--font-raleway)] text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4"
              variants={itemVariants}
            >
              Rudraksh Mahajan
            </motion.h1>

            {/* Tagline */}
            <motion.p
              className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/60 text-sm md:text-base mb-12"
              variants={itemVariants}
            >
              I design and build focused web experiences.
            </motion.p>

            {/* Social Links */}
            <motion.div className="space-y-5 mb-12" variants={containerVariants}>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group cursor-pointer"
                  variants={itemVariants}
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-[#F25912] w-8 h-8 flex items-center justify-center">
                    {social.customIcon ? (
                      <span className="font-bold text-xl">Bē</span>
                    ) : (
                      social.icon && <social.icon className="w-6 h-6" strokeWidth={1.5} />
                    )}
                  </span>
                  <span className="font-[family-name:var(--font-raleway)] text-lg md:text-xl">
                    {social.label}{" "}
                    <span className="text-[#F2F5F7]/60">{social.handle}</span>
                  </span>
                </motion.a>
              ))}
            </motion.div>

            {/* Action Links */}
            <motion.div className="space-y-3" variants={containerVariants}>
              <motion.a
                href="/work"
                className="flex items-center gap-2 text-[#F2F5F7]/80 hover:text-[#F2F5F7] group cursor-pointer"
                variants={itemVariants}
                whileHover={{ x: 8 }}
              >
                <span className="font-[family-name:var(--font-raleway)] underline underline-offset-4 decoration-[#F25912]">
                  View Work
                </span>
                <ArrowRight className="w-4 h-4 text-[#F25912] group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <motion.a
                href="/resume.pdf"
                className="flex items-center gap-2 text-[#F2F5F7]/80 hover:text-[#F2F5F7] group cursor-pointer"
                variants={itemVariants}
                whileHover={{ x: 8 }}
              >
                <span className="font-[family-name:var(--font-raleway)] underline underline-offset-4 decoration-[#F25912]">
                  Download Resume.
                </span>
                <ArrowRight className="w-4 h-4 text-[#F25912] group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </motion.div>

            {/* About Link */}
            <Link href="/about">
              <motion.div
                className="mt-16 flex items-center gap-2 cursor-pointer group"
                variants={itemVariants}
                whileHover={{ x: 8 }}
              >
                <span className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/60 group-hover:text-[#F2F5F7] transition-colors">
                  About
                </span>
                <motion.div
                  className="text-[#F25912]"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </motion.div>
            </Link>

            {/* Footer */}
            <motion.p
              className="mt-12 font-[family-name:var(--font-raleway)] text-[#F2F5F7]/40 text-xs"
              variants={itemVariants}
            >
              Designed and developed by{" "}
              <span className="text-[#F25912]">@ruex64</span>
            </motion.p>
          </div>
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
