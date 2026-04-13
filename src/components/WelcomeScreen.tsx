"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun } from "lucide-react";

export default function WelcomeScreen() {
  const [isVisible, setIsVisible] = useState(true);

  // Automatically hide the welcome screen after 3.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="welcome-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/95 backdrop-blur-md"
        >
          {/* Main Content Container with Staggered Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center text-center px-6"
          >
            {/* 1. The Picture / Graphic */}
            <div className="relative mb-8 w-32 h-32 md:w-40 md:h-40 flex items-center justify-center bg-green-50 rounded-full border-4 border-green-100 shadow-xl shadow-green-100/50">
              {/* Replace the Sun icon with an actual image once you have it in your public folder */}
              {/* <img src="/avurudu-art.png" alt="Avurudu" className="object-cover rounded-full" /> */}
              <Sun
                size={64}
                className="text-orange-500 animate-spin-slow"
                strokeWidth={1.5}
              />

              {/* Decorative accent dots */}
              <div className="absolute top-0 right-0 w-4 h-4 bg-yellow-400 rounded-full" />
              <div className="absolute bottom-2 left-2 w-3 h-3 bg-green-500 rounded-full" />
            </div>

            {/* 2. Sinhala Greeting */}
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="font-sinhala text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-700 to-emerald-500 mb-4 leading-tight tracking-wide"
            >
              සුභ අලුත් අවුරුද්දක් වේවා!
            </motion.h1>

            {/* 3. English Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="text-neutral-500 font-medium tracking-widest uppercase text-xs md:text-sm"
            >
              Happy Sinhala & Tamil New Year 2026
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
