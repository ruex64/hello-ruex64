"use client";

import { motion } from "framer-motion";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center bg-[#0B0B0C] px-6"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      <div className="flex flex-col items-center justify-center text-center">
        {/* Logo / Heading */}
        <motion.h1
          className="font-['Sansita_One'] text-5xl sm:text-6xl md:text-7xl lg:text-8xl italic tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-[#F2F5F7]">Rue</span>
          <span className="text-[#F25912]">x</span>
          <span className="text-[#F2F5F7]">64</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="font-[family-name:var(--font-raleway)] mt-4 md:mt-6 text-sm sm:text-base md:text-lg text-[#F2F5F7]/70 tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          Frontend developer · Web apps · Integrations
        </motion.p>

        {/* Minimal line animation */}
        <motion.div
          className="mt-8 md:mt-12 h-[1px] bg-[#F25912]"
          initial={{ width: 0 }}
          animate={{ width: 100 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeInOut" }}
          onAnimationComplete={() => {
            setTimeout(onComplete, 800);
          }}
        />
      </div>
    </motion.div>
  );
}
