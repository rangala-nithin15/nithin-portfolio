"use client";

import { Component, type ReactNode, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import type { CareerMilestoneId } from "@/data/portfolio";
import { isWebGLAvailable } from "@/lib/webgl";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WebGLFallback } from "@/components/scenes/WebGLFallback";
import { CareerStaircaseScene } from "./CareerStaircaseScene";

class CareerErrorBoundary extends Component<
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

interface CareerStaircaseCanvasProps {
  inViewport: boolean;
  revealProgress: number;
  selectedId: CareerMilestoneId | null;
  onSelect: (id: CareerMilestoneId) => void;
}

export function CareerStaircaseCanvas({
  inViewport,
  revealProgress,
  selectedId,
  onSelect,
}: CareerStaircaseCanvasProps) {
  const [webglSupported] = useState<boolean>(() => isWebGLAvailable());
  const { isMobile, maxDpr, shadowsEnabled } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();
  const [dprOverride, setDprOverride] = useState<number | null>(null);
  const dpr = dprOverride ?? Math.min(maxDpr, 1.5);

  if (!webglSupported) {
    return <WebGLFallback />;
  }

  return (
    <CareerErrorBoundary fallback={<WebGLFallback />}>
      <Canvas
        frameloop={inViewport ? "always" : "never"}
        shadows={shadowsEnabled}
        dpr={dpr}
        camera={{ position: [3.2, 5.0, 12.2], fov: 38, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        className="h-full w-full"
      >
        <PerformanceMonitor
          onDecline={() => setDprOverride(1)}
          onIncline={() => setDprOverride(maxDpr)}
        />
        <CareerStaircaseScene
          revealProgress={revealProgress}
          selectedId={selectedId}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          shadowsEnabled={shadowsEnabled}
          onSelect={onSelect}
        />
      </Canvas>
    </CareerErrorBoundary>
  );
}
