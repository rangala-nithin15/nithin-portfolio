"use client";

import { Component, type ReactNode, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import type { AchievementId } from "@/data/portfolio";
import { isWebGLAvailable } from "@/lib/webgl";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WebGLFallback } from "@/components/scenes/WebGLFallback";
import { TrophyMuseumScene } from "./TrophyMuseumScene";

class MuseumErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

interface TrophyMuseumCanvasProps {
  nearViewport: boolean;
  inViewport: boolean;
  selectedId: AchievementId | null;
  onSelect: (id: AchievementId) => void;
}

export function TrophyMuseumCanvas({
  nearViewport,
  inViewport,
  selectedId,
  onSelect,
}: TrophyMuseumCanvasProps) {
  const [webglSupported] = useState<boolean>(() => isWebGLAvailable());
  const { isMobile, maxDpr, shadowsEnabled } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();
  const [dprOverride, setDprOverride] = useState<number | null>(null);
  const dpr = dprOverride ?? Math.min(maxDpr, 1.5);

  if (!webglSupported) {
    return <WebGLFallback />;
  }

  if (!nearViewport) {
    return <div className="h-full w-full bg-[#050608]" aria-hidden="true" />;
  }

  return (
    <MuseumErrorBoundary fallback={<WebGLFallback />}>
      <Canvas
        frameloop={inViewport ? "always" : "never"}
        shadows={shadowsEnabled}
        dpr={dpr}
        camera={{ position: [0.4, 2.35, 9.4], fov: 40, near: 0.1, far: 45 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.18,
        }}
        className="h-full w-full"
      >
        <PerformanceMonitor
          onDecline={() => setDprOverride(1)}
          onIncline={() => setDprOverride(maxDpr)}
        />
        <TrophyMuseumScene
          selectedId={selectedId}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          shadowsEnabled={shadowsEnabled}
          onSelect={onSelect}
        />
      </Canvas>
    </MuseumErrorBoundary>
  );
}
