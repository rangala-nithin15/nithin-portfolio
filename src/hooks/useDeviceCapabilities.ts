"use client";

import { useEffect, useMemo, useState } from "react";
import { usePreferences } from "@/context/PreferencesContext";

export interface DeviceCapabilities {
  isMobile: boolean;
  maxDpr: number;
  particleCount: number;
  shadowsEnabled: boolean;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const { preferences } = usePreferences();
  const [device, setDevice] = useState({
    isMobile: false,
    lowTier: false,
  });

  useEffect(() => {
    const update = () => {
      const isMobile = window.innerWidth < 768;
      const cores = navigator.hardwareConcurrency || 4;
      setDevice({
        isMobile,
        lowTier: isMobile || cores <= 4,
      });
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return useMemo(() => {
    const quality = preferences.graphicsQuality;

    if (quality === "low") {
      return {
        isMobile: device.isMobile,
        maxDpr: 1,
        particleCount: 30,
        shadowsEnabled: false,
      };
    }

    if (quality === "balanced") {
      return {
        isMobile: device.isMobile,
        maxDpr: 1.25,
        particleCount: 65,
        shadowsEnabled: false,
      };
    }

    if (quality === "high") {
      return {
        isMobile: device.isMobile,
        maxDpr: 1.75,
        particleCount: 120,
        shadowsEnabled: !device.isMobile,
      };
    }

    // Auto mode
    return {
      isMobile: device.isMobile,
      maxDpr: device.lowTier ? 1.25 : 1.75,
      particleCount: device.isMobile ? 55 : 120,
      shadowsEnabled: !device.isMobile,
    };
  }, [device, preferences.graphicsQuality]);
}
