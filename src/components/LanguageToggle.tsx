"use client";

import { useLanguage } from "@/hooks/useLanguage";
import { motion } from "framer-motion";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex space-x-1 bg-neutral-200/50 p-1 rounded-full w-fit border border-neutral-200 backdrop-blur-sm shadow-inner">
      {(["si", "en"] as const).map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
            language === lang
              ? "text-neutral-900"
              : "text-neutral-500 hover:text-neutral-700"
          }`}
        >
          {/* Framer Motion shared layout animation for the background pill */}
          {language === lang && (
            <motion.div
              layoutId="active-language-pill"
              className="absolute inset-0 bg-white rounded-full shadow-sm border border-neutral-100"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}

          <span className="relative z-10">
            {lang === "en" ? "English" : "සිංහල"}
          </span>
        </button>
      ))}
    </div>
  );
}
