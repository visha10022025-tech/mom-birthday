"use client";
import { useEffect, useState } from "react";

export function useGyroTilt() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    function handleOrientation(e: DeviceOrientationEvent) {
      const beta = e.beta ?? 0; // front-back tilt, -180..180
      const gamma = e.gamma ?? 0; // left-right tilt, -90..90
      const x = Math.max(-1, Math.min(1, (beta - 45) / 45));
      const y = Math.max(-1, Math.min(1, gamma / 45));
      setTilt({ x, y });
    }

    const w = window as typeof window & {
      DeviceOrientationEvent?: { requestPermission?: () => Promise<string> };
    };

    if (w.DeviceOrientationEvent?.requestPermission) {
      // iOS: needs explicit user gesture to request; try silently, ignore failure.
      w.DeviceOrientationEvent.requestPermission()
        .then((state: string) => {
          if (state === "granted") {
            setEnabled(true);
            window.addEventListener("deviceorientation", handleOrientation);
          }
        })
        .catch(() => {});
    } else if (typeof window !== "undefined" && "DeviceOrientationEvent" in window) {
      setEnabled(true);
      window.addEventListener("deviceorientation", handleOrientation);
    }

    return () => window.removeEventListener("deviceorientation", handleOrientation);
  }, []);

  return { ...tilt, enabled };
}
