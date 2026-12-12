"use client";

import { useRef } from "react";
import * as THREE from "three";
import { ObstacleDetection } from "./ObstacleDetection";
import { Pedestrian } from "./Pedestrian";
import type { NavObstacle } from "./types";

interface NavigationCityProps {
  revealProgress: number;
  running: boolean;
  obstacles: NavObstacle[];
  detectedId: string | null;
  simulatedDistanceM: number | null;
  reducedMotion: boolean;
  shadowsEnabled: boolean;
  onDetectionChange: (id: string | null, dist: number | null) => void;
}

function stage(progress: number, start: number, end: number): number {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  const t = (progress - start) / (end - start);
  return 1 - Math.pow(1 - t, 3);
}

const BUILDINGS = [
  { x: -2.4, z: -2.65, w: 1.5, h: 1.65, d: 1.1, color: "#334155" },
  { x: -0.45, z: -2.75, w: 1.7, h: 2.25, d: 1.2, color: "#475569" },
  { x: 1.65, z: -2.65, w: 1.6, h: 1.85, d: 1.15, color: "#3B4A5E" },
  { x: -2.55, z: 2.7, w: 1.35, h: 1.4, d: 1.0, color: "#3B4A5E" },
  { x: 2.35, z: 2.7, w: 1.45, h: 1.55, d: 1.0, color: "#334155" },
];

export function NavigationCity({
  revealProgress,
  running,
  obstacles,
  detectedId,
  simulatedDistanceM,
  reducedMotion,
  shadowsEnabled,
  onDetectionChange,
}: NavigationCityProps) {
  const pedestrianPosRef = useRef(new THREE.Vector3(-2.1, 0.08, 1.55));

  const baseScale = stage(revealProgress, 0.0, 0.3);
  const cityScale = stage(revealProgress, 0.22, 0.72);
  const actorScale = stage(revealProgress, 0.6, 1.0);

  return (
    <group>
      {/* 1. City Foundation, Asphalt Road & Sidewalks */}
      <group scale={[baseScale, 1, baseScale]}>
        {/* Base Slab */}
        <mesh position={[0, -0.08, 0]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[7.8, 0.16, 6.8]} />
          <meshStandardMaterial color="#181F2A" roughness={0.85} />
        </mesh>

        {/* Asphalt Road */}
        <mesh position={[0, 0.005, 0]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[7.6, 0.02, 2.2]} />
          <meshStandardMaterial color="#272E3B" roughness={0.9} />
        </mesh>

        {/* Dashed Lane Markings */}
        {[-2.8, -1.6, -0.4, 0.8, 2.0, 3.0].map((x, idx) => (
          <mesh key={idx} position={[x, 0.02, 0]}>
            <boxGeometry args={[0.55, 0.008, 0.08]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.6} />
          </mesh>
        ))}

        {/* Zebra Pedestrian Crosswalk */}
        {[-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].map((z, idx) => (
          <mesh key={idx} position={[0, 0.02, z]}>
            <boxGeometry args={[0.68, 0.008, 0.16]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.5} />
          </mesh>
        ))}

        {/* Front & Back Raised Pavements */}
        <mesh position={[0, 0.04, 2.15]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[7.6, 0.08, 2.1]} />
          <meshStandardMaterial color="#4B5563" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.04, -2.15]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[7.6, 0.08, 2.1]} />
          <meshStandardMaterial color="#4B5563" roughness={0.82} />
        </mesh>
      </group>

      {/* 2. Architectural Buildings, Streetlights, Trees & Parked Vehicle */}
      <group scale={[1, cityScale, 1]}>
        {BUILDINGS.map((b, idx) => (
          <group key={idx} position={[b.x, 0.08, b.z]}>
            <mesh
              position={[0, b.h / 2, 0]}
              castShadow={shadowsEnabled}
              receiveShadow={shadowsEnabled}
            >
              <boxGeometry args={[b.w, b.h, b.d]} />
              <meshStandardMaterial
                color={b.color}
                metalness={0.25}
                roughness={0.68}
              />
            </mesh>
            {/* Roof Parapet */}
            <mesh position={[0, b.h + 0.04, 0]}>
              <boxGeometry args={[b.w + 0.06, 0.08, b.d + 0.06]} />
              <meshStandardMaterial color="#64748B" roughness={0.55} />
            </mesh>
            {/* Illuminated Windows */}
            {[0.45, 0.95].map((wy, wIdx) =>
              wy < b.h - 0.25 ? (
                <group key={wIdx} position={[0, wy, b.z < 0 ? b.d / 2 + 0.01 : -b.d / 2 - 0.01]}>
                  {[-0.35, 0.35].map((wx, cIdx) => (
                    <mesh key={cIdx} position={[wx, 0, 0]}>
                      <boxGeometry args={[0.32, 0.24, 0.02]} />
                      <meshStandardMaterial
                        color="#93C5FD"
                        emissive="#38BDF8"
                        emissiveIntensity={0.45}
                      />
                    </mesh>
                  ))}
                </group>
              ) : null
            )}
          </group>
        ))}

        {/* Streetlights */}
        {[-2.2, 2.2].map((x, idx) => (
          <group key={idx} position={[x, 0.08, 1.25]}>
            <mesh position={[0, 0.65, 0]}>
              <cylinderGeometry args={[0.03, 0.04, 1.3, 10]} />
              <meshStandardMaterial color="#94A3B8" metalness={0.85} roughness={0.25} />
            </mesh>
            <mesh position={[0, 1.3, -0.15]}>
              <boxGeometry args={[0.1, 0.06, 0.34]} />
              <meshStandardMaterial
                color="#FEF08A"
                emissive="#FDE047"
                emissiveIntensity={1.4}
              />
            </mesh>
          </group>
        ))}

        {/* Trees & Planters */}
        {[-0.85, 0.95].map((x, idx) => (
          <group key={idx} position={[x, 0.08, -1.3]}>
            <mesh position={[0, 0.08, 0]}>
              <boxGeometry args={[0.42, 0.16, 0.42]} />
              <meshStandardMaterial color="#64748B" roughness={0.75} />
            </mesh>
            <mesh position={[0, 0.28, 0]}>
              <cylinderGeometry args={[0.04, 0.05, 0.28, 8]} />
              <meshStandardMaterial color="#78350F" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.56, 0]} castShadow={shadowsEnabled}>
              <dodecahedronGeometry args={[0.26, 0]} />
              <meshStandardMaterial color="#15803D" roughness={0.72} />
            </mesh>
          </group>
        ))}

        {/* Parked Vehicle */}
        <group position={[-1.9, 0.04, -0.58]}>
          <mesh position={[0, 0.16, 0]} castShadow={shadowsEnabled}>
            <boxGeometry args={[1.05, 0.22, 0.48]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.7} roughness={0.28} />
          </mesh>
          <mesh position={[-0.05, 0.33, 0]}>
            <boxGeometry args={[0.58, 0.16, 0.42]} />
            <meshStandardMaterial color="#38BDF8" metalness={0.4} roughness={0.2} />
          </mesh>
          {[
            [-0.32, 0.07, 0.24],
            [0.32, 0.07, 0.24],
            [-0.32, 0.07, -0.24],
            [0.32, 0.07, -0.24],
          ].map(([wx, wy, wz], wIdx) => (
            <mesh key={wIdx} position={[wx, wy, wz]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 0.06, 12]} />
              <meshStandardMaterial color="#0F172A" roughness={0.8} />
            </mesh>
          ))}
        </group>
      </group>

      {/* 3. Pedestrian & Ultrasonic Obstacle Detection */}
      <Pedestrian
        running={running}
        obstacles={obstacles}
        reducedMotion={reducedMotion}
        revealScale={actorScale}
        onDetectionChange={onDetectionChange}
        pedestrianPosRef={pedestrianPosRef}
      />

      <ObstacleDetection
        obstacles={obstacles}
        detectedId={detectedId}
        simulatedDistanceM={simulatedDistanceM}
        pedestrianPosRef={pedestrianPosRef}
        reducedMotion={reducedMotion}
      />
    </group>
  );
}
