"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { TrophyType } from "@/data/portfolio";

interface TrophyModelProps {
  type: TrophyType;
  isSelected: boolean;
  reducedMotion: boolean;
  shadowsEnabled: boolean;
}

const TROPHY_COLORS: Record<TrophyType, string> = {
  "gold-cup": "#E5B84B",
  "silver-cup": "#DCE3EC",
  "bronze-cup": "#CD7F32",
  "innovation-crystal": "#00D9FF",
};

export function TrophyModel({
  type,
  isSelected,
  reducedMotion,
  shadowsEnabled,
}: TrophyModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Curved LatheGeometry cup profile
  const cupGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.11, 0.02),
      new THREE.Vector2(0.06, 0.14),
      new THREE.Vector2(0.14, 0.24),
      new THREE.Vector2(0.24, 0.42),
      new THREE.Vector2(0.27, 0.56),
      new THREE.Vector2(0.23, 0.56),
      new THREE.Vector2(0.19, 0.4),
      new THREE.Vector2(0.0, 0.24),
    ];
    return new THREE.LatheGeometry(pts, 28);
  }, []);

  useEffect(() => {
    return () => {
      cupGeometry.dispose();
    };
  }, [cupGeometry]);

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion) return;
    const safeDelta = Math.min(delta, 0.05);
    if (isSelected) {
      groupRef.current.rotation.y += safeDelta * 0.85;
    } else {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        0,
        1 - Math.exp(-3 * safeDelta)
      );
    }
  });

  const metalColor = TROPHY_COLORS[type];

  return (
    <group ref={groupRef}>
      {/* Layered Dark Marble & Metallic Plinth */}
      <mesh position={[0, 0.06, 0]} castShadow={shadowsEnabled}>
        <cylinderGeometry args={[0.24, 0.27, 0.12, 8]} />
        <meshStandardMaterial color="#181D26" metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.19, 0.21, 0.05, 16]} />
        <meshStandardMaterial color={metalColor} metalness={0.92} roughness={0.2} />
      </mesh>

      {type === "innovation-crystal" ? (
        /* Abstract IoT Innovation Crystal Award */
        <group position={[0, 0.54, 0]}>
          <mesh castShadow={shadowsEnabled}>
            <octahedronGeometry args={[0.24, 0]} />
            <meshStandardMaterial
              color="#00D9FF"
              emissive="#00D9FF"
              emissiveIntensity={isSelected ? 0.9 : 0.45}
              metalness={0.65}
              roughness={0.14}
            />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0, Math.PI / 6]}>
            <torusGeometry args={[0.31, 0.022, 12, 32]} />
            <meshStandardMaterial color="#DCE3EC" metalness={0.94} roughness={0.18} />
          </mesh>
        </group>
      ) : (
        /* Classic Championship / Symposium Cup */
        <group position={[0, 0.17, 0]}>
          {/* Stem */}
          <mesh position={[0, 0.11, 0]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.045, 0.08, 0.22, 16]} />
            <meshStandardMaterial color={metalColor} metalness={0.92} roughness={0.2} />
          </mesh>
          {/* Cup Bowl */}
          <mesh
            geometry={cupGeometry}
            position={[0, 0.2, 0]}
            castShadow={shadowsEnabled}
          >
            <meshStandardMaterial
              color={metalColor}
              metalness={0.93}
              roughness={0.18}
            />
          </mesh>
          {/* Left & Right Curved Handles */}
          {[-1, 1].map((dir) => (
            <mesh
              key={dir}
              position={[dir * 0.24, 0.56, 0]}
              rotation={[0, 0, dir * -0.22]}
            >
              <torusGeometry args={[0.1, 0.018, 10, 24, Math.PI * 1.15]} />
              <meshStandardMaterial
                color={metalColor}
                metalness={0.93}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}
