"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  ProcessorAssembly,
  type IntroStageCallbacks,
} from "./ProcessorAssembly";
import { StudioEnvironment } from "./StudioEnvironment";

interface IntelligentCoreSceneProps {
  introSkipped: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  particleCount: number;
  shadowsEnabled: boolean;
  callbacks: IntroStageCallbacks;
}

export function IntelligentCoreScene({
  introSkipped,
  reducedMotion,
  isMobile,
  particleCount,
  shadowsEnabled,
  callbacks,
}: IntelligentCoreSceneProps) {
  const targetLookAt = useRef(new THREE.Vector3(0, 0.25, 0));

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const scrollRatio =
      typeof window !== "undefined"
        ? Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1)
        : 0;

    // Base camera coordinates shift slightly on mobile to frame cleanly
    const baseX = isMobile ? 0.6 : 1.1;
    const baseY = (isMobile ? 4.4 : 3.6) + scrollRatio * 1.4;
    const baseZ = (isMobile ? 7.8 : 6.2) - scrollRatio * 1.1;

    // Subtle cursor-responsive parallax (capped for comfort)
    const pointerX = reducedMotion ? 0 : state.pointer.x * 0.45;
    const pointerY = reducedMotion ? 0 : state.pointer.y * 0.28;

    const desiredX = baseX + pointerX;
    const desiredY = baseY + pointerY;
    const desiredZ = baseZ;

    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-3.5 * safeDelta);
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      desiredX,
      lerpFactor
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      desiredY,
      lerpFactor
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      desiredZ,
      lerpFactor
    );

    state.camera.lookAt(targetLookAt.current);
  });

  return (
    <>
      <color attach="background" args={["#050608"]} />
      <fog attach="fog" args={["#050608", 7, 17]} />
      <StudioEnvironment intensity={0.75} />

      {/* Cinematic Three-Point + Core Accent Lighting */}
      <ambientLight intensity={0.28} color="#8B95A5" />
      <directionalLight
        position={[5, 7, 4]}
        intensity={2.4}
        color="#F5F5F5"
        castShadow={shadowsEnabled}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
      <directionalLight
        position={[-5, 3, -4]}
        intensity={0.95}
        color="#C0C7D1"
      />
      <pointLight
        position={[0, 1.05, 0]}
        intensity={4.8}
        distance={5.5}
        decay={2}
        color="#00D9FF"
      />

      <ProcessorAssembly
        introSkipped={introSkipped}
        reducedMotion={reducedMotion}
        particleCount={particleCount}
        shadowsEnabled={shadowsEnabled}
        callbacks={callbacks}
      />
    </>
  );
}
