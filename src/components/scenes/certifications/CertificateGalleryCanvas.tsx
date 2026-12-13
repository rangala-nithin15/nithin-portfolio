"use client";

import { Component, type ReactNode, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import type { CertificationId } from "@/data/portfolio";
import { isWebGLAvailable } from "@/lib/webgl";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WebGLFallback } from "@/components/scenes/WebGLFallback";
import { CertificateGalleryScene } from "./CertificateGalleryScene";

class GalleryErrorBoundary extends Component<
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

interface CertificateGalleryCanvasProps {
  nearViewport: boolean;
  inViewport: boolean;
  selectedId: CertificationId | null;
  onSelect: (id: CertificationId) => void;
}

export function CertificateGalleryCanvas({
  nearViewport,
  inViewport,
  selectedId,
  onSelect,
}: CertificateGalleryCanvasProps) {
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
    <GalleryErrorBoundary fallback={<WebGLFallback />}>
      <Canvas
        frameloop={inViewport ? "always" : "never"}
        shadows={shadowsEnabled}
        dpr={dpr}
        camera={{ position: [0, 2.05, 8.2], fov: 38, near: 0.1, far: 40 }}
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
        <CertificateGalleryScene
          selectedId={selectedId}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          shadowsEnabled={shadowsEnabled}
          onSelect={onSelect}
        />
      </Canvas>
    </GalleryErrorBoundary>
  );
}
