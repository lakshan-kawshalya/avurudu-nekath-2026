"use client";

import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { NekathEvent } from "@/data/nekath";

export function useCountdown(events: NekathEvent[], language: "en" | "si") {
  const [now, setNow] = useState<number>(new Date().getTime());

  // Track which events have already fired their warnings/alerts
  const notified10Min = useRef<Set<string>>(new Set());
  const notifiedStart = useRef<Set<string>>(new Set());

  // Hold the audio object in a ref so it isn't recreated every render
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize the audio object safely on the client side
  useEffect(() => {
    audioRef.current = new Audio("/sounds/alert.mp3");
    audioRef.current.loop = true;
    audioRef.current.load(); // Preload it so there is zero delay when triggered
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const currentTime = new Date().getTime();
      setNow(currentTime);

      events.forEach((event) => {
        const eventTime = new Date(event.time).getTime();
        const timeDiff = eventTime - currentTime;

        // --- 1. The 10-Minute Warning ---
        if (
          timeDiff <= 600000 &&
          timeDiff > 599000 &&
          !notified10Min.current.has(event.id)
        ) {
          notified10Min.current.add(event.id);
          toast(
            language === "en"
              ? `${event.title.en} begins in 10 minutes!`
              : `තව විනාඩි 10කින් ${event.title.si} ආරම්භ වේ!`,
            { duration: 10000, position: "top-center" },
          );
        }

        // --- 2. The EXACT Start Time Alert (00:00:00) ---
        // We check a 2-second window (timeDiff > -2000) just in case the browser
        // throttled the interval slightly while the app was in the background.
        if (
          timeDiff <= 0 &&
          timeDiff > -2000 &&
          !notifiedStart.current.has(event.id)
        ) {
          notifiedStart.current.add(event.id);

          // 1. Visual Alert (styled with a prominent green background)
          toast.success(
            language === "en"
              ? `${event.title.en} has commenced!`
              : `${event.title.si} උදාවිය!`,
            {
              duration: 15000,
              position: "top-center",
              style: { background: "#16a34a", color: "white", border: "none" },
            },
          );

          // 2. Audio Alert
          if (audioRef.current) {
            // We use .catch() to silently handle Autoplay Policy rejections
            audioRef.current.play().catch((err) => {
              console.warn(
                "Browser blocked audio playback until user interacts with the screen.",
                err,
              );
            });
          }

          // Automatically stop the beeping after 6 seconds
          setTimeout(() => {
            if (audioRef.current) {
              audioRef.current.pause();
              audioRef.current.currentTime = 0; // Reset to the beginning
            }
          }, 6000);

          // 3. Haptic/Vibration Alert
          if (typeof navigator !== "undefined" && navigator.vibrate) {
            // A ceremonial pattern: short pulse, short pulse, LONG pulse
            navigator.vibrate([200, 100, 200, 100, 800]);
          }
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [events, language]);

  const nextEvent = events.find((e) => new Date(e.time).getTime() > now);
  const timeRemaining = nextEvent
    ? new Date(nextEvent.time).getTime() - now
    : 0;

  return {
    nextEvent,
    days: Math.floor(timeRemaining / (1000 * 60 * 60 * 24)),
    hours: Math.floor(
      (timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    ),
    minutes: Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((timeRemaining % (1000 * 60)) / 1000),
  };
}
