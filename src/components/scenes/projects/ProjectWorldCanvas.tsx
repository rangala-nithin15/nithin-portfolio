"use client";

import { Component, type ReactNode, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import type { ProjectWorldId } from "@/data/portfolio";
import { isWebGLAvailable } from "@/lib/webgl";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WebGLFallback } from "@/components/scenes/WebGLFallback";
import { ProjectWorldScene } from "./ProjectWorldScene";
import type { NavigationSimState } from "./navigation/types";
import type { DemoHazardReport, ReportLocationId } from "./ocean/types";
import type { SmartHomeState } from "./smarthome/types";

class ProjectErrorBoundary extends Component<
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

interface ProjectWorldCanvasProps {
  inViewport: boolean;
  activeWorld: ProjectWorldId;
  revealProgress: number;
  cameraResetKey: number;
  navState: NavigationSimState;
  onNavDetectionChange: (id: string | null, dist: number | null) => void;
  oceanReports: DemoHazardReport[];
  oceanLocationId: ReportLocationId;
  smartHomeState: SmartHomeState;
}

export function ProjectWorldCanvas({
  inViewport,
  activeWorld,
  revealProgress,
  cameraResetKey,
  navState,
  onNavDetectionChange,
  oceanReports,
  oceanLocationId,
  smartHomeState,
}: ProjectWorldCanvasProps) {
  const [webglSupported] = useState<boolean>(() => isWebGLAvailable());
  const { isMobile, maxDpr, shadowsEnabled } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();
  const [dprOverride, setDprOverride] = useState<number | null>(null);
  const dpr = dprOverride ?? Math.min(maxDpr, 1.5);

  if (!webglSupported) {
    return <WebGLFallback />;
  }

  return (
    <ProjectErrorBoundary fallback={<WebGLFallback />}>
      <Canvas
        frameloop={inViewport ? "always" : "never"}
        shadows={shadowsEnabled}
        dpr={dpr}
        camera={{ position: [6.2, 5.1, 6.8], fov: 40, near: 0.1, far: 50 }}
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
        <ProjectWorldScene
          activeWorld={activeWorld}
          revealProgress={revealProgress}
          cameraResetKey={cameraResetKey}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          shadowsEnabled={shadowsEnabled}
          navState={navState}
          onNavDetectionChange={onNavDetectionChange}
          oceanReports={oceanReports}
          oceanLocationId={oceanLocationId}
          smartHomeState={smartHomeState}
        />
      </Canvas>
    </ProjectErrorBoundary>
  );
}
