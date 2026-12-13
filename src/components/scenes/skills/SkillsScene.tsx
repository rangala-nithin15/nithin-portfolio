"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  SKILL_HARDWARE_NODES,
  type HardwareComponentId,
} from "@/data/portfolio";
import { StudioEnvironment } from "@/components/scenes/StudioEnvironment";
import { ExplodedComputer, type RgbPreset } from "./ExplodedComputer";

interface SkillsSceneProps {
  explodeProgress: number;
  selectedId: HardwareComponentId | null;
  showLabels: boolean;
  rgbPreset: RgbPreset;
  reducedMotion: boolean;
  isMobile: boolean;
  shadowsEnabled: boolean;
  onSelect: (id: HardwareComponentId) => void;
}

const DEFAULT_CAM = new THREE.Vector3(4.6, 4.0, 5.8);
const DEFAULT_LOOK = new THREE.Vector3(0, 0.6, 0);

export function SkillsScene({
  explodeProgress,
  selectedId,
  showLabels,
  rgbPreset,
  reducedMotion,
  isMobile,
  shadowsEnabled,
  onSelect,
}: SkillsSceneProps) {
  const currentLookAt = useRef(DEFAULT_LOOK.clone());

  const activeNode = useMemo(
    () => SKILL_HARDWARE_NODES.find((n) => n.id === selectedId) ?? null,
    [selectedId]
  );

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-4.0 * safeDelta);

    const basePos = activeNode
      ? new THREE.Vector3(...activeNode.focusCamera)
      : DEFAULT_CAM.clone().multiplyScalar(isMobile ? 1.25 : 1);

    const targetLook = activeNode
      ? new THREE.Vector3(
          THREE.MathUtils.lerp(
            activeNode.assembledPos[0],
            activeNode.explodedPos[0],
            explodeProgress
          ),
          THREE.MathUtils.lerp(
            activeNode.assembledPos[1],
            activeNode.explodedPos[1],
            explodeProgress
          ),
          THREE.MathUtils.lerp(
            activeNode.assembledPos[2],
            activeNode.explodedPos[2],
            explodeProgress
          )
        )
      : DEFAULT_LOOK;

    const pointerX = reducedMotion || activeNode ? 0 : state.pointer.x * 0.22;
    const pointerY = reducedMotion || activeNode ? 0 : state.pointer.y * 0.14;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      basePos.x + pointerX,
      lerpFactor
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      basePos.y + pointerY,
      lerpFactor
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      basePos.z,
      lerpFactor
    );

    currentLookAt.current.lerp(targetLook, lerpFactor);
    state.camera.lookAt(currentLookAt.current);
  });

  return (
    <>
      <color attach="background" args={["#050608"]} />
      <StudioEnvironment intensity={0.95} />

      {/* Balanced 3-Point Product Studio Lighting */}
      <ambientLight intensity={0.28} color="#B8C4D4" />
      <directionalLight
        position={[6, 8, 6]}
        intensity={2.4}
        color="#FFFDF8"
        castShadow={shadowsEnabled}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight
        position={[-6, 4, 3]}
        intensity={1.25}
        color="#D6E2F0"
      />
      <directionalLight
        position={[0, 3, -7]}
        intensity={1.1}
        color="#00D9FF"
      />
      <pointLight
        position={[0, 2.2, 0]}
        intensity={1.5}
        distance={8}
        decay={2}
        color="#00D9FF"
      />

      <ExplodedComputer
        explodeProgress={explodeProgress}
        selectedId={selectedId}
        showLabels={showLabels}
        rgbPreset={rgbPreset}
        reducedMotion={reducedMotion}
        shadowsEnabled={shadowsEnabled}
        onSelect={onSelect}
      />
    </>
  );
}
