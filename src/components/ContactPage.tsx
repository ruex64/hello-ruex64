"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Send, Mail, Linkedin, Instagram } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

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

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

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
              Contact
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/80 text-base md:text-lg mb-8"
              variants={itemVariants}
            >
              Questions, ideas, feedback or just want to say{" "}
              <span className="text-[#F25912]">Hi</span>!
            </motion.p>

            {/* Contact Form */}
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-4 mb-8"
              variants={itemVariants}
            >
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="flex-1 bg-transparent border border-[#131416] rounded-lg px-4 py-3 font-[family-name:var(--font-raleway)] text-sm text-[#F2F5F7] placeholder:text-[#F2F5F7]/50 focus:outline-none focus:border-[#F25912]/50 transition-colors"
                />
                <input
                  type="email"
                  placeholder="contact@demo.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="flex-1 bg-transparent border border-[#131416] rounded-lg px-4 py-3 font-[family-name:var(--font-raleway)] text-sm text-[#F2F5F7] placeholder:text-[#F2F5F7]/50 focus:outline-none focus:border-[#F25912]/50 transition-colors"
                />
              </div>
              <textarea
                placeholder="Send your Message!"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                rows={5}
                className="w-full bg-transparent border border-[#131416] rounded-lg px-4 py-3 font-[family-name:var(--font-raleway)] text-sm text-[#F2F5F7] placeholder:text-[#F2F5F7]/50 focus:outline-none focus:border-[#F25912]/50 transition-colors resize-none"
              />
              <div className="flex justify-end">
                <motion.button
                  type="submit"
                  className="flex items-center gap-2 border border-[#131416] rounded-full px-6 py-2 font-[family-name:var(--font-raleway)] text-[#F25912] hover:border-[#F25912]/50 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.form>

            {/* Or Section */}
            <motion.div variants={itemVariants}>
              <p className="font-[family-name:var(--font-raleway)] text-[#F25912] font-semibold mb-4">
                Or
              </p>
              <div className="space-y-3">
                <a
                  href="mailto:mrudraksh0604@gmail.com"
                  className="flex items-center gap-3 text-[#F2F5F7]/80 hover:text-[#F2F5F7] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#F25912]" />
                  <span className="font-[family-name:var(--font-raleway)] text-sm">
                    mrudraksh0604@gmail.com
                  </span>
                </a>
                <a
                  href="https://linkedin.com/in/ruex64"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#F2F5F7]/80 hover:text-[#F2F5F7] transition-colors"
                >
                  <Linkedin className="w-5 h-5 text-[#F25912]" />
                  <span className="font-[family-name:var(--font-raleway)] text-sm">
                    LinkedIn <span className="text-[#F2F5F7]/50">@ruex64</span>
                  </span>
                </a>
                <a
                  href="https://instagram.com/ruex64"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#F2F5F7]/80 hover:text-[#F2F5F7] transition-colors"
                >
                  <Instagram className="w-5 h-5 text-[#F25912]" />
                  <span className="font-[family-name:var(--font-raleway)] text-sm">
                    Instagram <span className="text-[#F2F5F7]/50">@ruex64</span>
                  </span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Navigation & Footer */}
          <motion.div className="mt-12 pt-8" variants={itemVariants}>
            <Link
              href="/skills"
              className="flex flex-col items-start gap-1 group cursor-pointer mb-8"
            >
              <span className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/80 group-hover:text-[#F2F5F7] transition-colors">
                Projects
              </span>
              <motion.div
                className="text-[#F25912]"
                whileHover={{ x: -4 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowLeft className="w-5 h-5" />
              </motion.div>
            </Link>

            {/* Footer */}
            <p className="font-[family-name:var(--font-raleway)] text-[#F2F5F7]/40 text-xs">
              Designed and developed by{" "}
              <span className="text-[#F25912]">@ruex64</span>
            </p>
          </motion.div>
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
