"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Compass, Palette, Sparkles, ChevronRight } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { NekathEvent } from "@/data/nekath";
import LiveCompass from "./LiveCompass";

interface NekathCardProps {
  event: NekathEvent;
  isNext: boolean;
}

export default function NekathCard({ event, isNext }: NekathCardProps) {
  const { language } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Wrapping it in setTimeout makes the update asynchronous
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);

    // Cleanup function
    return () => clearTimeout(timer);
  }, []);

  const formattedTime = mounted
    ? new Date(event.time).toLocaleTimeString(
        language === "en" ? "en-US" : "si-LK",
        {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        },
      )
    : "--:--";

  const formattedDate = mounted
    ? new Date(event.time).toLocaleDateString(
        language === "en" ? "en-US" : "si-LK",
        {
          month: "short",
          day: "numeric",
        },
      )
    : "---";

  return (
    <motion.div
      layout // Enables smooth sorting animation
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: isNext ? 1.02 : 1.01 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative group rounded-[2rem]"
    >
      {/* The Glowing Gradient Underlay (Only for the active event) */}
      {isNext && (
        <div className="absolute -inset-0.5 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-400 rounded-[2rem] opacity-30 group-hover:opacity-50 blur-md transition-opacity duration-500 animate-pulse" />
      )}

      {/* Main Card Surface */}
      <div
        className={`relative h-full overflow-hidden backdrop-blur-xl rounded-[2rem] border transition-all duration-500 ${
          isNext
            ? "bg-white/95 border-green-500/30 shadow-xl shadow-green-900/5"
            : "bg-white/60 border-neutral-200/60 hover:bg-white/90 hover:shadow-lg hover:border-neutral-300"
        }`}
      >
        <div className="p-6 md:p-8">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              {/* Date/Time Badge */}
              <div
                className={`flex flex-col items-center justify-center min-w-[72px] h-[72px] rounded-2xl border ${
                  isNext
                    ? "bg-gradient-to-br from-green-500 to-emerald-600 text-white border-transparent"
                    : "bg-neutral-50 border-neutral-200 text-neutral-700 group-hover:bg-neutral-100 group-hover:border-neutral-300"
                } transition-colors duration-300`}
              >
                <span className="text-[11px] font-bold uppercase tracking-wider opacity-80 mb-0.5">
                  {formattedDate}
                </span>
                <span
                  className={`text-lg font-bold tracking-tight ${language === "si" ? "font-sinhala" : ""}`}
                >
                  {formattedTime.split(" ")[0]}
                </span>
              </div>

              <div>
                {isNext && (
                  <div className="flex items-center gap-1.5 text-green-600 mb-1">
                    <Sparkles size={14} className="animate-pulse" />
                    <span
                      className={`text-xs font-bold uppercase tracking-widest ${language === "si" ? "font-sinhala" : ""}`}
                    >
                      {language === "en" ? "Upcoming" : "මීළඟ නැකත"}
                    </span>
                  </div>
                )}
                <h3
                  className={`text-xl md:text-2xl font-bold text-neutral-900 ${language === "si" ? "font-sinhala tracking-wide" : "tracking-tight"}`}
                >
                  {event.title[language]}
                </h3>
              </div>
            </div>
          </div>

          {/* Action Area */}
          <div
            className={`p-5 rounded-2xl bg-neutral-900/5 border border-neutral-900/10 text-neutral-700 leading-relaxed ${language === "si" ? "font-sinhala text-[15px]" : "text-sm font-medium"}`}
          >
            {event.action[language]}
          </div>

          {/* Footer Metadata (Colors & Directions) */}
          {(event.color || event.direction || event.duration) && (
            <div className="mt-5 flex flex-col flex-wrap gap-2.5">
              {event.duration && (
                <div className="flex items-center px-3.5 py-1.5 rounded-full bg-neutral-100/80 text-neutral-600 text-xs font-semibold backdrop-blur-md">
                  <Clock size={14} className="mr-2 opacity-70" />
                  <span className={language === "si" ? "font-sinhala" : ""}>
                    {event.duration[language]}
                  </span>
                </div>
              )}
              {event.color && (
                <div className="flex items-center px-3.5 py-1.5 rounded-full bg-orange-50 text-orange-700 text-xs font-semibold border border-orange-200/50">
                  <Palette size={14} className="mr-2 opacity-70" />
                  <span className={language === "si" ? "font-sinhala" : ""}>
                    {event.color[language]}
                  </span>
                </div>
              )}
              {event.direction && (
                <LiveCompass
                  targetDirectionEn={event.direction.en}
                  targetDirectionSi={event.direction.si}
                  language={language}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
