"use client";

import { useEffect, useState } from "react";

export interface DeviceCapabilities {
  isMobile: boolean;
  maxDpr: number;
  particleCount: number;
  shadowsEnabled: boolean;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>({
    isMobile: false,
    maxDpr: 1.75,
    particleCount: 120,
    shadowsEnabled: true,
  });

  useEffect(() => {
    const update = () => {
      const isMobile = window.innerWidth < 768;
      const cores = navigator.hardwareConcurrency || 4;
      const lowTier = isMobile || cores <= 4;

      setCaps({
        isMobile,
        maxDpr: lowTier ? 1.25 : 1.75,
        particleCount: isMobile ? 55 : 120,
        shadowsEnabled: !isMobile,
      });
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return caps;
}
