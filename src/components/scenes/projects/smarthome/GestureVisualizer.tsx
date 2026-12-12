"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { SmartHomeChannel } from "./types";

interface GestureVisualizerProps {
  activeChannel: SmartHomeChannel | null;
  activeLabel: string | null;
  reducedMotion: boolean;
}

// 21-point stylized MediaPipe-like hand landmark offsets (wrist + 5 fingers)
const LANDMARK_POINTS: [number, number, number][] = [
  [0, -0.22, 0], // wrist
  [-0.14, -0.1, 0], [-0.2, 0.02, 0], [-0.24, 0.12, 0], [-0.27, 0.2, 0], // thumb
  [-0.08, 0.02, 0], [-0.09, 0.16, 0], [-0.09, 0.28, 0], [-0.09, 0.38, 0], // index
  [0, 0.04, 0], [0, 0.18, 0], [0, 0.31, 0], [0, 0.41, 0], // middle
  [0.08, 0.02, 0], [0.09, 0.15, 0], [0.09, 0.26, 0], [0.09, 0.35, 0], // ring
  [0.16, -0.02, 0], [0.18, 0.09, 0], [0.19, 0.18, 0], [0.2, 0.25, 0], // pinky
];

export function GestureVisualizer({
  activeChannel,
  activeLabel,
  reducedMotion,
}: GestureVisualizerProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.position.y = 0.88 + Math.sin(t * 2.0) * 0.04;
    groupRef.current.rotation.y = 0.25 + Math.sin(t * 1.1) * 0.08;
  });

  return (
    <group ref={groupRef} position={[-2.15, 0.88, 1.55]} rotation={[0, 0.25, 0]}>
      {/* Scanner Pedestal */}
      <mesh position={[0, -0.42, 0]}>
        <cylinderGeometry args={[0.26, 0.32, 0.08, 18]} />
        <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.28} />
      </mesh>

      {/* 21 Hand Landmark Nodes */}
      {LANDMARK_POINTS.map(([x, y, z], idx) => {
        const isHighlighted =
          (activeChannel === 1 && idx >= 5 && idx <= 8) ||
          (activeChannel === 2 && idx >= 5 && idx <= 12) ||
          (activeChannel === 3 && idx > 0);

        return (
          <mesh key={idx} position={[x, y, z]}>
            <sphereGeometry args={[idx === 0 ? 0.042 : 0.028, 10, 10]} />
            <meshStandardMaterial
              color={isHighlighted ? "#10B981" : "#00D9FF"}
              emissive={isHighlighted ? "#10B981" : "#00D9FF"}
              emissiveIntensity={isHighlighted ? 1.8 : 0.9}
            />
          </mesh>
        );
      })}

      <Html position={[0, 0.55, 0]} center style={{ pointerEvents: "none" }}>
        <div className="whitespace-nowrap rounded-sm border border-[#10B981]/60 bg-[#050608]/95 px-2 py-0.5 font-mono text-[10px] text-[#10B981]">
          {activeLabel ? `CV: ${activeLabel}` : "MediaPipe Hand Landmarks (Demo)"}
        </div>
      </Html>
    </group>
  );
}
