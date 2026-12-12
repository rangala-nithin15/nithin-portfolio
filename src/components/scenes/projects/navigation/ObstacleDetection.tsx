"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { NavObstacle } from "./types";

interface ObstacleDetectionProps {
  obstacles: NavObstacle[];
  detectedId: string | null;
  simulatedDistanceM: number | null;
  pedestrianPosRef: React.MutableRefObject<THREE.Vector3>;
  reducedMotion: boolean;
}

export function ObstacleDetection({
  obstacles,
  detectedId,
  simulatedDistanceM,
  pedestrianPosRef,
  reducedMotion,
}: ObstacleDetectionProps) {
  const wave1Ref = useRef<THREE.Mesh>(null);
  const wave2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (wave1Ref.current) {
      wave1Ref.current.position.set(
        pedestrianPosRef.current.x,
        0.65,
        pedestrianPosRef.current.z
      );
      const s1 = reducedMotion ? 1.2 : 0.6 + ((t * 1.4) % 1) * 1.1;
      wave1Ref.current.scale.setScalar(s1);
    }
    if (wave2Ref.current) {
      wave2Ref.current.position.set(
        pedestrianPosRef.current.x,
        0.65,
        pedestrianPosRef.current.z
      );
      const s2 = reducedMotion ? 1.6 : 0.6 + (((t * 1.4) + 0.5) % 1) * 1.1;
      wave2Ref.current.scale.setScalar(s2);
    }
  });

  return (
    <group>
      {/* Ultrasonic Detection Waves around Pedestrian */}
      <mesh ref={wave1Ref} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.42, 0.46, 32]} />
        <meshBasicMaterial
          color={detectedId ? "#F59E0B" : "#00D9FF"}
          transparent
          opacity={detectedId ? 0.8 : 0.4}
        />
      </mesh>
      <mesh ref={wave2Ref} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.42, 0.46, 32]} />
        <meshBasicMaterial
          color={detectedId ? "#F59E0B" : "#00D9FF"}
          transparent
          opacity={detectedId ? 0.55 : 0.25}
        />
      </mesh>

      {/* Obstacles */}
      {obstacles.map((obs) => {
        const isDetected = detectedId === obs.id;

        return (
          <group key={obs.id} position={obs.position}>
            {obs.kind === "cone" ? (
              <group>
                <mesh position={[0, 0.02, 0]}>
                  <boxGeometry args={[0.28, 0.04, 0.28]} />
                  <meshStandardMaterial color="#1E242E" roughness={0.6} />
                </mesh>
                <mesh position={[0, 0.2, 0]} castShadow>
                  <coneGeometry args={[0.11, 0.34, 14]} />
                  <meshStandardMaterial
                    color="#F97316"
                    emissive={isDetected ? "#F59E0B" : "#000000"}
                    emissiveIntensity={isDetected ? 0.45 : 0}
                    roughness={0.45}
                  />
                </mesh>
              </group>
            ) : obs.kind === "barrier" ? (
              <group>
                <mesh position={[0, 0.2, 0]} castShadow>
                  <boxGeometry args={[0.45, 0.24, 0.12]} />
                  <meshStandardMaterial
                    color="#EAB308"
                    emissive={isDetected ? "#F59E0B" : "#000000"}
                    emissiveIntensity={isDetected ? 0.4 : 0}
                    roughness={0.5}
                  />
                </mesh>
                {[-0.18, 0.18].map((x, i) => (
                  <mesh key={i} position={[x, 0.08, 0]}>
                    <boxGeometry args={[0.05, 0.16, 0.18]} />
                    <meshStandardMaterial color="#334155" roughness={0.6} />
                  </mesh>
                ))}
              </group>
            ) : (
              <mesh position={[0, 0.16, 0]} castShadow>
                <boxGeometry args={[0.32, 0.32, 0.32]} />
                <meshStandardMaterial
                  color="#B45309"
                  emissive={isDetected ? "#F59E0B" : "#000000"}
                  emissiveIntensity={isDetected ? 0.4 : 0}
                  roughness={0.65}
                />
              </mesh>
            )}

            {/* Illustrative CV Bounding Box & Alert when detected */}
            {isDetected ? (
              <>
                <mesh position={[0, 0.22, 0]}>
                  <boxGeometry args={[0.48, 0.46, 0.48]} />
                  <meshBasicMaterial
                    color="#00D9FF"
                    wireframe
                    transparent
                    opacity={0.85}
                  />
                </mesh>
                <Html position={[0, 0.65, 0]} center style={{ pointerEvents: "none" }}>
                  <div className="whitespace-nowrap rounded-sm border border-[#F59E0B] bg-[#050608]/95 px-2 py-0.5 font-mono text-[10px] text-[#F59E0B] shadow-md">
                    {obs.label} · ~{simulatedDistanceM ?? 0.9}m · ALERT
                  </div>
                </Html>
              </>
            ) : null}
          </group>
        );
      })}
    </group>
  );
}
