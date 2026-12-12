"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { ProjectWorldId } from "@/data/portfolio";
import { StudioEnvironment } from "@/components/scenes/StudioEnvironment";
import { NavigationCity } from "./navigation/NavigationCity";
import type { NavigationSimState } from "./navigation/types";
import { CoastalWorld } from "./ocean/CoastalWorld";
import type { DemoHazardReport, ReportLocationId } from "./ocean/types";
import { SmartHome } from "./smarthome/SmartHome";
import type { SmartHomeState } from "./smarthome/types";

interface ProjectWorldSceneProps {
  activeWorld: ProjectWorldId;
  revealProgress: number;
  cameraResetKey: number;
  reducedMotion: boolean;
  isMobile: boolean;
  shadowsEnabled: boolean;
  navState: NavigationSimState;
  onNavDetectionChange: (id: string | null, dist: number | null) => void;
  oceanReports: DemoHazardReport[];
  oceanLocationId: ReportLocationId;
  smartHomeState: SmartHomeState;
}

const WORLD_CAMERAS: Record<
  ProjectWorldId,
  { pos: [number, number, number]; look: [number, number, number] }
> = {
  navigation: { pos: [6.2, 5.1, 6.8], look: [0, 0.55, 0] },
  ocean: { pos: [6.0, 4.9, 6.8], look: [0, 0.45, 0.2] },
  smarthome: { pos: [5.6, 4.5, 6.1], look: [0, 0.85, -0.3] },
};

export function ProjectWorldScene({
  activeWorld,
  revealProgress,
  reducedMotion,
  isMobile,
  shadowsEnabled,
  navState,
  onNavDetectionChange,
  oceanReports,
  oceanLocationId,
  smartHomeState,
}: ProjectWorldSceneProps) {
  const currentLookAt = useRef(new THREE.Vector3(0, 0.55, 0));

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-3.8 * safeDelta);

    const cfg = WORLD_CAMERAS[activeWorld];
    const scale = isMobile ? 1.24 : 1;

    const pointerX = reducedMotion ? 0 : state.pointer.x * 0.3;
    const pointerY = reducedMotion ? 0 : state.pointer.y * 0.18;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      cfg.pos[0] * scale + pointerX,
      lerpFactor
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      cfg.pos[1] * scale + pointerY,
      lerpFactor
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      cfg.pos[2] * scale,
      lerpFactor
    );

    const targetLook = new THREE.Vector3(...cfg.look);
    currentLookAt.current.lerp(targetLook, lerpFactor);
    state.camera.lookAt(currentLookAt.current);
  });

  return (
    <>
      <color attach="background" args={["#050608"]} />
      <StudioEnvironment intensity={0.85} />

      <ambientLight intensity={0.35} color="#CBD5E1" />
      <directionalLight
        position={[7, 10, 7]}
        intensity={2.2}
        color="#FFFDF8"
        castShadow={shadowsEnabled}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight
        position={[-6, 5, -4]}
        intensity={0.9}
        color="#93C5FD"
      />

      {activeWorld === "navigation" ? (
        <NavigationCity
          revealProgress={revealProgress}
          running={navState.running}
          obstacles={navState.obstacles}
          detectedId={navState.detectedObstacleId}
          simulatedDistanceM={navState.simulatedDistanceM}
          reducedMotion={reducedMotion}
          shadowsEnabled={shadowsEnabled}
          onDetectionChange={onNavDetectionChange}
        />
      ) : activeWorld === "ocean" ? (
        <CoastalWorld
          revealProgress={revealProgress}
          reports={oceanReports}
          selectedLocationId={oceanLocationId}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          shadowsEnabled={shadowsEnabled}
        />
      ) : (
        <SmartHome
          revealProgress={revealProgress}
          state={smartHomeState}
          reducedMotion={reducedMotion}
          shadowsEnabled={shadowsEnabled}
        />
      )}
    </>
  );
}
