"use client";

import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/hooks/useLanguage";
import { useCountdown } from "@/hooks/useCountdown";
import { nekathData } from "@/data/nekath";
import LanguageToggle from "@/components/LanguageToggle";
import NekathCard from "@/components/NekathCard";
import { Sparkles } from "lucide-react";
import WelcomeScreen from "@/components/WelcomeScreen";

export default function Home() {
  const { language } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().getTime());
  const { nextEvent, days, hours, minutes, seconds } = useCountdown(
    nekathData,
    language,
  );

  useEffect(() => {
    // 1. Trigger the mount state
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);

    // 2. Start the clock interval
    const interval = setInterval(() => {
      setCurrentTime(new Date().getTime());
    }, 60000);

    // 3. Cleanup BOTH when the component unmounts
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  // Dynamically sort events: Upcoming first, Past last
  const sortedEvents = useMemo(() => {
    const upcoming = nekathData.filter(
      (e) => new Date(e.time).getTime() >= currentTime,
    );
    const past = nekathData.filter(
      (e) => new Date(e.time).getTime() < currentTime,
    );

    // Sort upcoming chronologically
    upcoming.sort(
      (a, b) => new Date(a.time).getTime() - new Date(b.time).getTime(),
    );
    // Sort past chronologically (or reverse if you prefer recent past first)
    past.sort(
      (a, b) => new Date(a.time).getTime() - new Date(b.time).getTime(),
    );

    return { upcoming, past };
  }, [currentTime]);

  if (!mounted) return null;

  return (
    <>
      <WelcomeScreen />

      <main className="min-h-screen bg-[#F4F4F5] text-neutral-900 pb-24 selection:bg-green-200">
        {/* Sleek Navigation */}
        <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-neutral-200/50 shadow-sm">
          <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
            <h1 className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-emerald-600">
              Avurudu 2026
            </h1>
            <LanguageToggle />
          </div>
        </nav>

        <div className="max-w-3xl mx-auto px-6 pt-28">
          {/* Premium Countdown Section */}
          <div className="mb-14 flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white px-8 py-10 rounded-[2.5rem] shadow-xl shadow-neutral-200/50 border border-neutral-100 w-full text-center relative overflow-hidden"
            >
              {/* Subtle background gradient for countdown */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-32 bg-green-500/10 blur-[60px] rounded-full pointer-events-none" />

              <p
                className={`text-neutral-500 font-semibold mb-6 relative z-10 ${language === "si" ? "font-sinhala text-sm" : "text-xs uppercase tracking-widest"}`}
              >
                {language === "en"
                  ? "Time until next auspicious time"
                  : "මීළඟ නැකතට ඉතිරි කාලය"}
              </p>

              {nextEvent ? (
                <div className="flex justify-center gap-4 sm:gap-6 md:gap-8 relative z-10">
                  {[
                    { label: language === "en" ? "Days" : "දින", value: days },
                    {
                      label: language === "en" ? "Hours" : "පැය",
                      value: hours,
                    },
                    {
                      label: language === "en" ? "Mins" : "විනාඩි",
                      value: minutes,
                    },
                    {
                      label: language === "en" ? "Secs" : "තත්පර",
                      value: seconds,
                    },
                  ].map((time, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <div className="text-4xl sm:text-5xl md:text-6xl font-light text-neutral-900 font-mono tracking-tighter mb-2">
                        {time.value.toString().padStart(2, "0")}
                      </div>
                      <span
                        className={`text-[10px] sm:text-xs font-bold text-neutral-400 uppercase tracking-widest ${language === "si" ? "font-sinhala" : ""}`}
                      >
                        {time.label}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-green-600 font-medium text-lg relative z-10">
                  <Sparkles className="inline-block mr-2 mb-1" size={20} />
                  <span className={language === "si" ? "font-sinhala" : ""}>
                    {language === "en"
                      ? "All auspicious times have concluded."
                      : "සියලුම නැකැත් අවසන් වී ඇත."}
                  </span>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sorted Nekath Cards Feed */}
          <div className="space-y-6">
            <AnimatePresence>
              {/* Upcoming Events Render First */}
              {sortedEvents.upcoming.map((event) => (
                <NekathCard
                  key={event.id}
                  event={event}
                  isNext={nextEvent?.id === event.id}
                />
              ))}

              {/* Visual Divider if there are past events */}
              {sortedEvents.past.length > 0 &&
                sortedEvents.upcoming.length > 0 && (
                  <div className="flex items-center gap-4 py-4 opacity-50">
                    <div className="h-px bg-neutral-300 flex-1" />
                    <span
                      className={`text-xs font-bold uppercase tracking-widest text-neutral-400 ${language === "si" ? "font-sinhala" : ""}`}
                    >
                      {language === "en" ? "Completed" : "අවසන් වූ නැකැත්"}
                    </span>
                    <div className="h-px bg-neutral-300 flex-1" />
                  </div>
                )}

              {/* Past Events Render Last (Slightly faded) */}
              {sortedEvents.past.map((event) => (
                <div
                  key={`past-${event.id}`}
                  className="opacity-60 grayscale-[0.2]"
                >
                  <NekathCard event={event} isNext={false} />
                </div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </>
  );
}
