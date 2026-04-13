"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";

// 1. Define strict types for the component props
interface LiveCompassProps {
  targetDirectionEn: string; // e.g., "South", "East"
  targetDirectionSi: string;
  language: "en" | "si";
}

// 2. Extend standard DOM types to include Apple's custom iOS properties
interface IOSDeviceOrientationEvent extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

interface IOSDeviceOrientationEventStatic {
  requestPermission?: () => Promise<"granted" | "denied" | "default">;
}

const directionToDegrees: Record<string, number> = {
  North: 0,
  East: 90,
  South: 180,
  West: 270,
};

export default function LiveCompass({
  targetDirectionEn,
  targetDirectionSi,
  language,
}: LiveCompassProps) {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [heading, setHeading] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const targetDegree = directionToDegrees[targetDirectionEn] ?? 0;

  const isAligned =
    heading !== null &&
    (Math.abs(heading - targetDegree) <= 15 ||
      Math.abs(heading - targetDegree) >= 345);

  const requestAccess = async () => {
    // Safely cast the global object to our custom static interface
    const OrientationAPI =
      window.DeviceOrientationEvent as unknown as IOSDeviceOrientationEventStatic;

    if (typeof OrientationAPI.requestPermission === "function") {
      try {
        const permissionState = await OrientationAPI.requestPermission();
        if (permissionState === "granted") {
          startListening();
        } else {
          setError("Permission denied");
        }
      } catch (err) {
        setError("Setup failed");
      }
    } else {
      // Non-iOS devices (Android, older iOS)
      startListening();
    }
  };

  const startListening = () => {
    setIsActive(true);
    window.addEventListener(
      "deviceorientationabsolute",
      handleOrientation,
      true,
    );
    window.addEventListener("deviceorientation", handleOrientation, true);
  };

  const handleOrientation = (event: DeviceOrientationEvent) => {
    // Safely cast the event to check for iOS-specific heading
    const iosEvent = event as IOSDeviceOrientationEvent;
    let currentHeading = iosEvent.webkitCompassHeading;

    // Fallback for Android using standard alpha
    if (currentHeading === undefined && event.alpha !== null) {
      currentHeading = 360 - event.alpha;
    }

    if (currentHeading !== undefined && currentHeading !== null) {
      setHeading(Math.round(currentHeading));
    }
  };

  useEffect(() => {
    return () => {
      window.removeEventListener(
        "deviceorientationabsolute",
        handleOrientation,
      );
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, []);

  if (error) {
    return (
      <div className="px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 text-xs font-semibold border border-red-200">
        Compass unavailable
      </div>
    );
  }

  if (!isActive) {
    return (
      <button
        onClick={requestAccess}
        className="flex items-center px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200 hover:bg-blue-100 transition-colors"
      >
        <Compass size={14} className="mr-2" />
        <span className={language === "si" ? "font-sinhala" : ""}>
          {language === "en"
            ? `Face ${targetDirectionEn}`
            : `${targetDirectionSi} බලා`}
        </span>
      </button>
    );
  }

  return (
    <div
      className={`flex items-center px-4 py-1.5 rounded-full transition-all duration-300 ${
        isAligned
          ? "bg-green-100 text-green-800 border border-green-300 shadow-sm shadow-green-200/50"
          : "bg-neutral-100 text-neutral-600 border border-neutral-200"
      }`}
    >
      <motion.div
        className="relative w-4 h-4 mr-2"
        animate={{ rotate: heading ? -heading : 0 }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={isAligned ? "text-green-600" : "text-neutral-400"}
        >
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      </motion.div>

      <span
        className={`text-xs font-bold ${language === "si" ? "font-sinhala" : ""}`}
      >
        {isAligned
          ? language === "en"
            ? "Perfect!"
            : "නිවැරදියි!"
          : language === "en"
            ? `Turn to ${targetDirectionEn}`
            : `${targetDirectionSi}ට හැරෙන්න`}
      </span>
    </div>
  );
}
