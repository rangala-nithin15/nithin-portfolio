"use client";

import { Component, type ReactNode, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { isWebGLAvailable } from "@/lib/webgl";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { IntelligentCoreScene } from "./IntelligentCoreScene";
import type { IntroStageCallbacks } from "./ProcessorAssembly";
import { WebGLFallback } from "./WebGLFallback";

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface HeroCanvasProps {
  introSkipped: boolean;
  inViewport?: boolean;
  callbacks: IntroStageCallbacks;
}

export function HeroCanvas({
  introSkipped,
  inViewport = true,
  callbacks,
}: HeroCanvasProps) {
  const [webglSupported] = useState<boolean>(() => isWebGLAvailable());
  const { isMobile, maxDpr, particleCount, shadowsEnabled } =
    useDeviceCapabilities();
  const reducedMotion = useReducedMotion();
  const [dprOverride, setDprOverride] = useState<number | null>(null);
  const dpr = dprOverride ?? Math.min(maxDpr, 1.5);

  if (!webglSupported) {
    return <WebGLFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<WebGLFallback />}>
      <Canvas
        frameloop={inViewport ? "always" : "never"}
        shadows={shadowsEnabled}
        dpr={dpr}
        camera={{ position: [1.1, 3.6, 6.2], fov: 42, near: 0.1, far: 40 }}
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
        <IntelligentCoreScene
          introSkipped={introSkipped}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          particleCount={particleCount}
          shadowsEnabled={shadowsEnabled}
          callbacks={callbacks}
        />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
