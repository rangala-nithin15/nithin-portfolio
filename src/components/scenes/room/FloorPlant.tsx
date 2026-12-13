"use client";

import { useMemo } from "react";

interface FloorPlantProps {
  shadowsEnabled: boolean;
}

export function FloorPlant({ shadowsEnabled }: FloorPlantProps) {
  const leafSpecs = useMemo(
    () => [
      { pos: [0, 0.56, 0] as [number, number, number], rot: [0.35, 0.2, 0.1] as [number, number, number], scale: 1.0, light: true },
      { pos: [0.1, 0.5, 0.08] as [number, number, number], rot: [0.65, 0.9, -0.1] as [number, number, number], scale: 0.9, light: false },
      { pos: [-0.11, 0.52, 0.06] as [number, number, number], rot: [0.6, -0.8, 0.15] as [number, number, number], scale: 0.95, light: true },
      { pos: [0.06, 0.48, -0.11] as [number, number, number], rot: [-0.62, 0.5, 0.1] as [number, number, number], scale: 0.88, light: false },
      { pos: [-0.08, 0.49, -0.09] as [number, number, number], rot: [-0.58, -0.7, -0.1] as [number, number, number], scale: 0.92, light: true },
      { pos: [0.14, 0.39, -0.02] as [number, number, number], rot: [0.15, 1.5, -0.65] as [number, number, number], scale: 0.82, light: true },
      { pos: [-0.15, 0.4, 0.02] as [number, number, number], rot: [0.1, -1.4, 0.65] as [number, number, number], scale: 0.84, light: false },
      { pos: [0.02, 0.42, 0.14] as [number, number, number], rot: [0.78, 0.1, 0] as [number, number, number], scale: 0.85, light: false },
      { pos: [-0.02, 0.42, -0.14] as [number, number, number], rot: [-0.75, 0.1, 0] as [number, number, number], scale: 0.85, light: true },
      { pos: [0, 0.66, -0.02] as [number, number, number], rot: [0.15, 0.4, 0.15] as [number, number, number], scale: 0.78, light: true },
    ],
    []
  );

  return (
    <group position={[-1.72, 0, 1.32]}>
      {/* Terracotta Pot */}
      <mesh position={[0, 0.16, 0]} castShadow={shadowsEnabled} receiveShadow={shadowsEnabled}>
        <cylinderGeometry args={[0.2, 0.14, 0.32, 16]} />
        <meshStandardMaterial color="#B86B4B" roughness={0.78} />
      </mesh>
      {/* Pot Rim */}
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[0.215, 0.21, 0.05, 16]} />
        <meshStandardMaterial color="#A65E40" roughness={0.75} />
      </mesh>
      {/* Soil Surface */}
      <mesh position={[0, 0.31, 0]}>
        <cylinderGeometry args={[0.185, 0.185, 0.02, 14]} />
        <meshStandardMaterial color="#3B281B" roughness={0.95} />
      </mesh>

      {/* Main Stems */}
      {[
        [0, 0.42, 0, 0.05],
        [0.05, 0.39, 0.04, -0.18],
        [-0.05, 0.4, -0.03, 0.2],
      ].map(([x, y, z, tilt], idx) => (
        <mesh key={idx} position={[x, y, z]} rotation={[tilt, 0, tilt]}>
          <cylinderGeometry args={[0.012, 0.018, 0.24, 6]} />
          <meshStandardMaterial color="#457A35" roughness={0.75} />
        </mesh>
      ))}

      {/* Individual Leaf Blades */}
      {leafSpecs.map((leaf, idx) => (
        <mesh
          key={idx}
          position={leaf.pos}
          rotation={leaf.rot}
          scale={[leaf.scale, leaf.scale, leaf.scale]}
          castShadow={shadowsEnabled}
        >
          <boxGeometry args={[0.11, 0.014, 0.26]} />
          <meshStandardMaterial
            color={leaf.light ? "#568E42" : "#457A35"}
            roughness={0.62}
          />
        </mesh>
      ))}
    </group>
  );
}
