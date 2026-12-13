"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CONTACT_CHANNELS, type ContactChannelId } from "@/data/portfolio";
import { StudioEnvironment } from "@/components/scenes/StudioEnvironment";
import { ControlTerminal } from "./ControlTerminal";
import { SatelliteDish } from "./SatelliteDish";
import { SignalWaves } from "./SignalWaves";

interface CommunicationStationSceneProps {
  revealProgress: number;
  selectedId: ContactChannelId | null;
  reducedMotion: boolean;
  isMobile: boolean;
  shadowsEnabled: boolean;
  onSelect: (id: ContactChannelId) => void;
}

function stage(progress: number, start: number, end: number): number {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  const t = (progress - start) / (end - start);
  return 1 - Math.pow(1 - t, 3);
}

const DEFAULT_CAM = new THREE.Vector3(4.8, 3.8, 6.4);
const DEFAULT_LOOK = new THREE.Vector3(0, 1.05, 0.25);

export function CommunicationStationScene({
  revealProgress,
  selectedId,
  reducedMotion,
  isMobile,
  shadowsEnabled,
  onSelect,
}: CommunicationStationSceneProps) {
  const currentLookAt = useRef(DEFAULT_LOOK.clone());

  const activeChannel = useMemo(
    () => CONTACT_CHANNELS.find((c) => c.id === selectedId) ?? null,
    [selectedId]
  );

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-3.8 * safeDelta);

    const scale = isMobile ? 1.28 : 1;
    const targetPos = activeChannel
      ? new THREE.Vector3(
          activeChannel.positionX * 0.8 + 1.9,
          2.6,
          isMobile ? 6.0 : 5.2
        )
      : DEFAULT_CAM.clone().multiplyScalar(scale);

    const targetLook = activeChannel
      ? new THREE.Vector3(activeChannel.positionX * 0.65, 0.9, 0.8)
      : DEFAULT_LOOK;

    const pointerX =
      reducedMotion || activeChannel ? 0 : state.pointer.x * 0.25;
    const pointerY =
      reducedMotion || activeChannel ? 0 : state.pointer.y * 0.14;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetPos.x + pointerX,
      lerpFactor
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetPos.y + pointerY,
      lerpFactor
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetPos.z,
      lerpFactor
    );

    currentLookAt.current.lerp(targetLook, lerpFactor);
    state.camera.lookAt(currentLookAt.current);
  });

  const baseScale = stage(revealProgress, 0.0, 0.3);
  const dishScale = stage(revealProgress, 0.2, 0.65);
  const terminalScale = stage(revealProgress, 0.5, 0.9);
  const wavesActive = revealProgress >= 0.78;

  return (
    <>
      <color attach="background" args={["#050608"]} />
      <StudioEnvironment intensity={0.9} />

      <ambientLight intensity={0.34} color="#B8C4D4" />
      <directionalLight
        position={[6, 9, 6]}
        intensity={2.0}
        color="#FFFDF8"
        castShadow={shadowsEnabled}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight
        position={[-6, 4, -4]}
        intensity={0.95}
        color="#00D9FF"
      />

      {/* Station Metallic Platform */}
      <group scale={[baseScale, 1, baseScale]}>
        <mesh position={[0, 0.06, 0.2]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[6.4, 0.14, 4.6]} />
          <meshStandardMaterial color="#141922" metalness={0.55} roughness={0.48} />
        </mesh>
        <mesh position={[0, 0.135, 0.2]}>
          <boxGeometry args={[6.2, 0.015, 4.4]} />
          <meshStandardMaterial color="#1E2633" metalness={0.65} roughness={0.4} />
        </mesh>
      </group>

      <SatelliteDish
        revealScale={dishScale}
        selectedX={activeChannel ? activeChannel.positionX : null}
        reducedMotion={reducedMotion}
        shadowsEnabled={shadowsEnabled}
      />

      <ControlTerminal
        revealScale={terminalScale}
        selectedId={selectedId}
        shadowsEnabled={shadowsEnabled}
        onSelect={onSelect}
      />

      <SignalWaves
        active={wavesActive}
        accentColor={activeChannel?.accentColor ?? "#00D9FF"}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
