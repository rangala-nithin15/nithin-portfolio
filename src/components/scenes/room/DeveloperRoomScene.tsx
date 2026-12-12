"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ABOUT_HOTSPOTS, type RoomHotspotId } from "@/data/portfolio";
import { StudioEnvironment } from "@/components/scenes/StudioEnvironment";
import { DeveloperRoom } from "./DeveloperRoom";

interface DeveloperRoomSceneProps {
  revealProgress: number;
  selectedHotspot: RoomHotspotId | null;
  reducedMotion: boolean;
  isMobile: boolean;
  shadowsEnabled: boolean;
  onSelectHotspot: (id: RoomHotspotId) => void;
}

const DEFAULT_CAMERA = new THREE.Vector3(5.1, 4.3, 5.1);
const DEFAULT_LOOK_AT = new THREE.Vector3(0, 0.9, -0.35);

export function DeveloperRoomScene({
  revealProgress,
  selectedHotspot,
  reducedMotion,
  isMobile,
  shadowsEnabled,
  onSelectHotspot,
}: DeveloperRoomSceneProps) {
  const currentLookAt = useRef(DEFAULT_LOOK_AT.clone());

  const activeHotspot = useMemo(
    () => ABOUT_HOTSPOTS.find((h) => h.id === selectedHotspot) ?? null,
    [selectedHotspot]
  );

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-4.0 * safeDelta);

    const basePos = activeHotspot
      ? new THREE.Vector3(...activeHotspot.cameraOffset)
      : DEFAULT_CAMERA.clone().multiplyScalar(isMobile ? 1.15 : 1);

    const targetLook = activeHotspot
      ? new THREE.Vector3(...activeHotspot.lookAt)
      : DEFAULT_LOOK_AT;

    // Gentle cursor parallax (kept subtle so labels stay readable)
    const pointerX = reducedMotion || activeHotspot ? 0 : state.pointer.x * 0.25;
    const pointerY = reducedMotion || activeHotspot ? 0 : state.pointer.y * 0.16;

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
      <StudioEnvironment intensity={0.65} />
      <ambientLight intensity={0.45} color="#8B95A5" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.9}
        color="#F5F5F5"
        castShadow={shadowsEnabled}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight
        position={[-4, 4, 2]}
        intensity={0.7}
        color="#00D9FF"
      />

      <DeveloperRoom
        revealProgress={revealProgress}
        selectedHotspot={selectedHotspot}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
        shadowsEnabled={shadowsEnabled}
        onSelectHotspot={onSelectHotspot}
      />
    </>
  );
}
