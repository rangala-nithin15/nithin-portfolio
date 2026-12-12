"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  SKILL_HARDWARE_NODES,
  type HardwareComponentId,
} from "@/data/portfolio";
import { ExplodedComputer } from "./ExplodedComputer";

interface SkillsSceneProps {
  explodeProgress: number;
  selectedId: HardwareComponentId | null;
  showLabels: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  shadowsEnabled: boolean;
  onSelect: (id: HardwareComponentId) => void;
}

const DEFAULT_CAM = new THREE.Vector3(4.1, 3.5, 4.8);
const DEFAULT_LOOK = new THREE.Vector3(0, 0.7, 0);

export function SkillsScene({
  explodeProgress,
  selectedId,
  showLabels,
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
      : DEFAULT_CAM.clone().multiplyScalar(isMobile ? 1.2 : 1);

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
      <ambientLight intensity={0.38} color="#8B95A5" />
      <directionalLight
        position={[5, 7, 5]}
        intensity={2.1}
        color="#F5F5F5"
        castShadow={shadowsEnabled}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight
        position={[-5, 3, -3]}
        intensity={0.9}
        color="#C0C7D1"
      />
      <pointLight
        position={[0, 1.5, 0]}
        intensity={2.2}
        distance={7}
        decay={2}
        color="#00D9FF"
      />

      <ExplodedComputer
        explodeProgress={explodeProgress}
        selectedId={selectedId}
        showLabels={showLabels}
        reducedMotion={reducedMotion}
        shadowsEnabled={shadowsEnabled}
        onSelect={onSelect}
      />
    </>
  );
}
