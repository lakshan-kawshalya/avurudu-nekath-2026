"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
// Added the 'X' icon for the close button
import { Compass, RotateCcw, RotateCw, CheckCircle2, X } from "lucide-react";

interface LiveCompassProps {
  targetDirectionEn: string;
  targetDirectionSi: string;
  language: "en" | "si";
}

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
  const hasVibratedRef = useRef<boolean>(false);

  const targetDegree = directionToDegrees[targetDirectionEn] ?? 0;

  const headingDiff =
    heading !== null ? ((targetDegree - heading + 540) % 360) - 180 : 0;

  const isAligned = heading !== null && Math.abs(headingDiff) <= 25;

  useEffect(() => {
    if (isAligned && !hasVibratedRef.current) {
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(50);
      }
      hasVibratedRef.current = true;
    } else if (!isAligned) {
      hasVibratedRef.current = false;
    }
  }, [isAligned]);

  const requestAccess = async () => {
    const OrientationAPI =
      window.DeviceOrientationEvent as unknown as IOSDeviceOrientationEventStatic;
    if (typeof OrientationAPI.requestPermission === "function") {
      try {
        const state = await OrientationAPI.requestPermission();
        if (state === "granted") startListening();
        else setError("Permission denied");
      } catch (err) {
        setError("Setup failed");
      }
    } else {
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

  // NEW: A function to stop the compass and reset the UI
  const stopListening = () => {
    setIsActive(false);
    setHeading(null);
    hasVibratedRef.current = false;
    window.removeEventListener("deviceorientationabsolute", handleOrientation);
    window.removeEventListener("deviceorientation", handleOrientation);
  };

  const handleOrientation = (event: DeviceOrientationEvent) => {
    const iosEvent = event as IOSDeviceOrientationEvent;
    let currentHeading = iosEvent.webkitCompassHeading;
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

  if (error) return null;

  if (!isActive) {
    return (
      <button
        onClick={requestAccess}
        className="flex items-center px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200 hover:bg-blue-100 transition-colors shadow-sm"
      >
        <Compass size={14} className="mr-2" />
        <span className={language === "si" ? "font-sinhala" : ""}>
          {language === "en"
            ? `Find ${targetDirectionEn}`
            : `${targetDirectionSi} දිශාව සොයන්න`}
        </span>
      </button>
    );
  }

  const turnRight = headingDiff > 25;

  // CHANGED: The active div is now a button that calls stopListening
  return (
    <button
      onClick={stopListening}
      className={`flex items-center justify-between px-4 py-1.5 rounded-full transition-colors duration-300 w-fit ${
        isAligned
          ? "bg-green-100 text-green-800 border border-green-300 shadow-sm shadow-green-200"
          : "bg-orange-50 text-orange-700 border border-orange-200"
      }`}
    >
      <div className="flex items-center">
        <div className="mr-2">
          {isAligned ? (
            <CheckCircle2 size={16} className="text-green-600" />
          ) : turnRight ? (
            <RotateCw size={14} className="text-orange-500 animate-pulse" />
          ) : (
            <RotateCcw size={14} className="text-orange-500 animate-pulse" />
          )}
        </div>

        <span
          className={`text-xs font-bold tracking-wide mr-3 ${language === "si" ? "font-sinhala" : ""}`}
        >
          {isAligned
            ? language === "en"
              ? `Facing ${targetDirectionEn}`
              : `නිවැරදි දිශාවයි`
            : turnRight
              ? language === "en"
                ? "Turn Right"
                : "දකුණට හැරෙන්න"
              : language === "en"
                ? "Turn Left"
                : "වමට හැරෙන්න"}
        </span>
      </div>

      {/* Close Icon to indicate it's clickable */}
      <X
        size={14}
        className="opacity-50 hover:opacity-100 transition-opacity"
      />
    </button>
  );
}
