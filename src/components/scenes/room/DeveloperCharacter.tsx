"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface DeveloperCharacterProps {
  visibleScale: number;
  reducedMotion: boolean;
  isSelected: boolean;
  onSelect: () => void;
}

export function DeveloperCharacter({
  visibleScale,
  reducedMotion,
  isSelected,
  onSelect,
}: DeveloperCharacterProps) {
  const leftHandRef = useRef<THREE.Mesh>(null);
  const rightHandRef = useRef<THREE.Mesh>(null);
  const headRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reducedMotion || visibleScale < 0.5) return;
    const t = state.clock.getElapsedTime();

    if (leftHandRef.current) {
      leftHandRef.current.position.y = 0.81 + Math.sin(t * 7.5) * 0.015;
    }
    if (rightHandRef.current) {
      rightHandRef.current.position.y = 0.81 + Math.cos(t * 7.5 + 0.8) * 0.015;
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.9) * 0.06;
      headRef.current.rotation.x = 0.08 + Math.sin(t * 1.4) * 0.025;
    }
  });

  if (visibleScale <= 0.01) return null;

  const accentColor = isSelected ? "#00D9FF" : "#1C2430";

  return (
    <group
      position={[-0.22, 0.08, -0.08]}
      scale={visibleScale}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* Torso / Hoodie */}
      <mesh position={[0, 0.84, 0.14]} castShadow>
        <boxGeometry args={[0.42, 0.48, 0.24]} />
        <meshStandardMaterial
          color={accentColor}
          metalness={0.35}
          roughness={0.55}
        />
      </mesh>

      {/* Hoodie Collar */}
      <mesh position={[0, 1.07, 0.14]}>
        <cylinderGeometry args={[0.13, 0.16, 0.08, 12]} />
        <meshStandardMaterial color="#141B24" roughness={0.6} />
      </mesh>

      {/* Head & Stylized Glasses */}
      <group ref={headRef} position={[0, 1.24, 0.12]}>
        <mesh castShadow>
          <boxGeometry args={[0.25, 0.27, 0.24]} />
          <meshStandardMaterial color="#C8A288" roughness={0.65} />
        </mesh>
        {/* Stylized Hair Cap */}
        <mesh position={[0, 0.11, 0.02]}>
          <boxGeometry args={[0.26, 0.1, 0.26]} />
          <meshStandardMaterial color="#12161D" roughness={0.7} />
        </mesh>
        {/* Glasses Frame */}
        <mesh position={[-0.055, 0.02, -0.125]}>
          <boxGeometry args={[0.075, 0.045, 0.02]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={isSelected ? 0.8 : 0.25}
          />
        </mesh>
        <mesh position={[0.055, 0.02, -0.125]}>
          <boxGeometry args={[0.075, 0.045, 0.02]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={isSelected ? 0.8 : 0.25}
          />
        </mesh>
      </group>

      {/* Arms */}
      <mesh position={[-0.24, 0.88, -0.02]} rotation={[0.75, 0, -0.12]}>
        <boxGeometry args={[0.09, 0.34, 0.09]} />
        <meshStandardMaterial color="#1A222D" roughness={0.55} />
      </mesh>
      <mesh position={[0.24, 0.88, -0.02]} rotation={[0.75, 0, 0.12]}>
        <boxGeometry args={[0.09, 0.34, 0.09]} />
        <meshStandardMaterial color="#1A222D" roughness={0.55} />
      </mesh>

      {/* Typing Hands */}
      <mesh ref={leftHandRef} position={[-0.14, 0.81, -0.26]}>
        <boxGeometry args={[0.08, 0.045, 0.09]} />
        <meshStandardMaterial color="#C8A288" roughness={0.65} />
      </mesh>
      <mesh ref={rightHandRef} position={[0.12, 0.81, -0.26]}>
        <boxGeometry args={[0.08, 0.045, 0.09]} />
        <meshStandardMaterial color="#C8A288" roughness={0.65} />
      </mesh>
    </group>
  );
}
