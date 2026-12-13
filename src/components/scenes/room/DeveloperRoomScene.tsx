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
  roomLightOn: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  shadowsEnabled: boolean;
  onSelectHotspot: (id: RoomHotspotId) => void;
  onToggleRoomLight: () => void;
}

const DEFAULT_CAMERA = new THREE.Vector3(5.1, 4.3, 5.1);
const DEFAULT_LOOK_AT = new THREE.Vector3(0, 0.9, -0.35);

export function DeveloperRoomScene({
  revealProgress,
  selectedHotspot,
  roomLightOn,
  reducedMotion,
  isMobile,
  shadowsEnabled,
  onSelectHotspot,
  onToggleRoomLight,
}: DeveloperRoomSceneProps) {
  const currentLookAt = useRef(DEFAULT_LOOK_AT.clone());
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const lightLevelRef = useRef(roomLightOn ? 1 : 0);

  const activeHotspot = useMemo(
    () => ABOUT_HOTSPOTS.find((h) => h.id === selectedHotspot) ?? null,
    [selectedHotspot]
  );

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-4.0 * safeDelta);

    // Smoothly transition ambient/key lighting between Lights OFF and Lights ON
    const targetLight = roomLightOn ? 1 : 0;
    lightLevelRef.current = THREE.MathUtils.lerp(
      lightLevelRef.current,
      targetLight,
      reducedMotion ? 1 : 1 - Math.exp(-6.0 * safeDelta)
    );
    if (ambientRef.current) {
      ambientRef.current.intensity = 0.36 + lightLevelRef.current * 0.42;
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity = 1.35 + lightLevelRef.current * 0.55;
    }

    const basePos = activeHotspot
      ? new THREE.Vector3(...activeHotspot.cameraOffset)
      : DEFAULT_CAMERA.clone().multiplyScalar(isMobile ? 1.15 : 1);

    const targetLook = activeHotspot
      ? new THREE.Vector3(...activeHotspot.lookAt)
      : DEFAULT_LOOK_AT;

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
      <StudioEnvironment intensity={roomLightOn ? 0.85 : 0.6} />

      <ambientLight ref={ambientRef} intensity={0.36} color="#CBD5E1" />
      <directionalLight
        ref={keyLightRef}
        position={[5, 8, 5]}
        intensity={1.35}
        color="#FFF9EB"
        castShadow={shadowsEnabled}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight
        position={[-4, 4, 2]}
        intensity={0.55}
        color="#00D9FF"
      />

      <DeveloperRoom
        revealProgress={revealProgress}
        selectedHotspot={selectedHotspot}
        roomLightOn={roomLightOn}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
        shadowsEnabled={shadowsEnabled}
        onSelectHotspot={onSelectHotspot}
        onToggleRoomLight={onToggleRoomLight}
      />
    </>
  );
}
