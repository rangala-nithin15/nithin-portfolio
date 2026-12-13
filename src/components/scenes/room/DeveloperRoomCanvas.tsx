"use client";

import { Component, type ReactNode, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import type { RoomHotspotId } from "@/data/portfolio";
import { isWebGLAvailable } from "@/lib/webgl";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WebGLFallback } from "@/components/scenes/WebGLFallback";
import { DeveloperRoomScene } from "./DeveloperRoomScene";

class RoomErrorBoundary extends Component<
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

interface DeveloperRoomCanvasProps {
  inViewport: boolean;
  revealProgress: number;
  selectedHotspot: RoomHotspotId | null;
  roomLightOn: boolean;
  onSelectHotspot: (id: RoomHotspotId) => void;
  onToggleRoomLight: () => void;
}

export function DeveloperRoomCanvas({
  inViewport,
  revealProgress,
  selectedHotspot,
  roomLightOn,
  onSelectHotspot,
  onToggleRoomLight,
}: DeveloperRoomCanvasProps) {
  const [webglSupported] = useState<boolean>(() => isWebGLAvailable());
  const { isMobile, maxDpr, shadowsEnabled } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();
  const [dprOverride, setDprOverride] = useState<number | null>(null);
  const dpr = dprOverride ?? Math.min(maxDpr, 1.5);

  if (!webglSupported) {
    return <WebGLFallback />;
  }

  return (
    <RoomErrorBoundary fallback={<WebGLFallback />}>
      <Canvas
        frameloop={inViewport ? "always" : "never"}
        shadows={shadowsEnabled}
        dpr={dpr}
        camera={{ position: [5.1, 4.3, 5.1], fov: 36, near: 0.1, far: 35 }}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
        className="h-full w-full"
      >
        <PerformanceMonitor
          onDecline={() => setDprOverride(1)}
          onIncline={() => setDprOverride(maxDpr)}
        />
        <DeveloperRoomScene
          revealProgress={revealProgress}
          selectedHotspot={selectedHotspot}
          roomLightOn={roomLightOn}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          shadowsEnabled={shadowsEnabled}
          onSelectHotspot={onSelectHotspot}
          onToggleRoomLight={onToggleRoomLight}
        />
      </Canvas>
    </RoomErrorBoundary>
  );
}
