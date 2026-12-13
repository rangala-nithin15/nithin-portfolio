"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SignalWavesProps {
  active: boolean;
  accentColor: string;
  reducedMotion: boolean;
}

export function SignalWaves({
  active,
  accentColor,
  reducedMotion,
}: SignalWavesProps) {
  const wave1Ref = useRef<THREE.Mesh>(null);
  const wave2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!active) return;
    const t = state.clock.getElapsedTime();

    if (wave1Ref.current) {
      const p1 = reducedMotion ? 0.45 : (t * 0.65) % 1;
      wave1Ref.current.position.set(0, 2.3 + p1 * 1.4, 0.8 + p1 * 1.1);
      wave1Ref.current.scale.setScalar(0.35 + p1 * 1.35);
    }
    if (wave2Ref.current) {
      const p2 = reducedMotion ? 0.8 : ((t * 0.65) + 0.5) % 1;
      wave2Ref.current.position.set(0, 2.3 + p2 * 1.4, 0.8 + p2 * 1.1);
      wave2Ref.current.scale.setScalar(0.35 + p2 * 1.35);
    }
  });

  if (!active) return null;

  return (
    <group rotation={[0.72, 0, 0]}>
      <mesh ref={wave1Ref}>
        <torusGeometry args={[0.45, 0.015, 8, 32]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.55} />
      </mesh>
      <mesh ref={wave2Ref}>
        <torusGeometry args={[0.45, 0.015, 8, 32]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}
