"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { NavObstacle } from "./types";

interface PedestrianProps {
  running: boolean;
  obstacles: NavObstacle[];
  reducedMotion: boolean;
  revealScale: number;
  onDetectionChange: (
    obstacleId: string | null,
    distanceM: number | null
  ) => void;
  pedestrianPosRef: React.MutableRefObject<THREE.Vector3>;
}

const WAYPOINTS: [number, number, number][] = [
  [-2.8, 0.08, 1.55],
  [2.8, 0.08, 1.55],
  [2.8, 0.08, -1.55],
  [-2.8, 0.08, -1.55],
];

export function Pedestrian({
  running,
  obstacles,
  reducedMotion,
  revealScale,
  onDetectionChange,
  pedestrianPosRef,
}: PedestrianProps) {
  const groupRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const pathIndexRef = useRef(0);
  const progressRef = useRef(0.12);
  const lastReportedId = useRef<string | null>(null);
  const lastReportedDist = useRef<number | null>(null);

  useFrame((state, delta) => {
    if (!groupRef.current || revealScale < 0.2) return;
    const safeDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    // Compute current position on loop
    const currWp = WAYPOINTS[pathIndexRef.current];
    const nextWp = WAYPOINTS[(pathIndexRef.current + 1) % WAYPOINTS.length];

    const posX = THREE.MathUtils.lerp(currWp[0], nextWp[0], progressRef.current);
    const posZ = THREE.MathUtils.lerp(currWp[2], nextWp[2], progressRef.current);

    // Check distance to nearest obstacle
    let nearestId: string | null = null;
    let nearestDist = Infinity;

    for (const obs of obstacles) {
      const dx = obs.position[0] - posX;
      const dz = obs.position[2] - posZ;
      const d = Math.hypot(dx, dz);
      if (d < 1.55 && d < nearestDist) {
        nearestDist = d;
        nearestId = obs.id;
      }
    }

    const distRounded =
      nearestId !== null ? Math.round(nearestDist * 10) / 10 : null;
    if (
      nearestId !== lastReportedId.current ||
      distRounded !== lastReportedDist.current
    ) {
      lastReportedId.current = nearestId;
      lastReportedDist.current = distRounded;
      onDetectionChange(nearestId, distRounded);
    }

    // Pause when obstacle is very close ahead (< 0.95)
    const blockedAhead = nearestId !== null && nearestDist < 0.95;

    if (running && !blockedAhead && !reducedMotion) {
      const segLen = Math.hypot(nextWp[0] - currWp[0], nextWp[2] - currWp[2]);
      const speed = 0.85 / Math.max(segLen, 0.1);
      progressRef.current += safeDelta * speed;

      if (progressRef.current >= 1) {
        progressRef.current = 0;
        pathIndexRef.current = (pathIndexRef.current + 1) % WAYPOINTS.length;
      }
    }

    groupRef.current.position.set(posX, 0.08, posZ);
    pedestrianPosRef.current.set(posX, 0.08, posZ);

    // Face travel direction
    const dirAngle = Math.atan2(nextWp[0] - currWp[0], nextWp[2] - currWp[2]);
    groupRef.current.rotation.y = dirAngle;

    // Subtle walking stride
    const stride =
      running && !blockedAhead && !reducedMotion ? Math.sin(t * 7.5) * 0.35 : 0;
    if (leftLegRef.current) leftLegRef.current.rotation.x = stride;
    if (rightLegRef.current) rightLegRef.current.rotation.x = -stride;
  });

  if (revealScale <= 0.01) return null;

  return (
    <group ref={groupRef} position={[-2.1, 0.08, 1.55]} scale={revealScale}>
      {/* Legs */}
      <mesh ref={leftLegRef} position={[-0.07, 0.22, 0]} castShadow>
        <boxGeometry args={[0.09, 0.38, 0.09]} />
        <meshStandardMaterial color="#1E293B" roughness={0.65} />
      </mesh>
      <mesh ref={rightLegRef} position={[0.07, 0.22, 0]} castShadow>
        <boxGeometry args={[0.09, 0.38, 0.09]} />
        <meshStandardMaterial color="#1E293B" roughness={0.65} />
      </mesh>

      {/* Torso */}
      <mesh position={[0, 0.56, 0]} castShadow>
        <boxGeometry args={[0.26, 0.34, 0.16]} />
        <meshStandardMaterial color="#2563EB" roughness={0.55} />
      </mesh>

      {/* Assistive Chest Wearable (ESP32 + Ultrasonic Sensor) */}
      <mesh position={[0, 0.6, 0.095]}>
        <boxGeometry args={[0.14, 0.08, 0.035]} />
        <meshStandardMaterial
          color="#00D9FF"
          emissive="#00D9FF"
          emissiveIntensity={1.1}
        />
      </mesh>

      {/* Head */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <sphereGeometry args={[0.11, 14, 14]} />
        <meshStandardMaterial color="#D6B196" roughness={0.6} />
      </mesh>

      {/* White Assistive Cane */}
      <mesh position={[0.16, 0.28, 0.24]} rotation={[0.58, 0, -0.08]}>
        <cylinderGeometry args={[0.012, 0.012, 0.68, 8]} />
        <meshStandardMaterial color="#F5F5F5" roughness={0.35} />
      </mesh>
    </group>
  );
}
