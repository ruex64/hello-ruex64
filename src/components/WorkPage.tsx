"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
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

export default function WorkPage() {
  return (
    <motion.main
      className="min-h-screen bg-[#0B0B0C] text-[#F2F5F7] overflow-hidden p-6 md:p-10 lg:p-12"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="min-h-[calc(100vh-3rem)] md:min-h-[calc(100vh-5rem)] lg:min-h-[calc(100vh-6rem)] flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
        {/* Left Content - Bordered Container */}
        <motion.div
          className="lg:flex-1 border border-[#131416] rounded-lg p-8 md:p-12 lg:p-16 flex flex-col justify-between h-full lg:min-h-[calc(100vh-6rem)]"
          variants={containerVariants}
        >
          <div className="max-w-xl">
            {/* Title */}
            <motion.h1
              className="font-[family-name:var(--font-raleway)] text-4xl md:text-5xl font-bold tracking-tight mb-8"
              variants={itemVariants}
            >
              Work
            </motion.h1>

            {/* Placeholder */}
            <motion.p
              className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/60 text-lg"
              variants={itemVariants}
            >
              Coming soon...
            </motion.p>
          </div>

          {/* Navigation */}
          <motion.div
            className="mt-16"
            variants={itemVariants}
          >
            <Link
              href="/"
              className="flex flex-col items-start gap-1 group cursor-pointer"
            >
              <span className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/80 group-hover:text-[#F2F5F7] transition-colors">
                Home
              </span>
              <motion.div
                className="text-[#F25912]"
                whileHover={{ x: -4 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowLeft className="w-5 h-5" />
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Content - empty for now */}
        <div className="flex-1" />
      </div>
    </motion.main>
  );
}
