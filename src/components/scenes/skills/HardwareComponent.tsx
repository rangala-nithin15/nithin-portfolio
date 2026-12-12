"use client";

import { type ReactNode, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { HardwareComponentId } from "@/data/portfolio";

interface HardwareComponentProps {
  id: HardwareComponentId;
  label: string;
  assembledPos: [number, number, number];
  explodedPos: [number, number, number];
  explodeProgress: number;
  selectedId: HardwareComponentId | null;
  showLabels: boolean;
  reducedMotion: boolean;
  onSelect: (id: HardwareComponentId) => void;
  children: ReactNode;
}

export function HardwareComponent({
  id,
  label,
  assembledPos,
  explodedPos,
  explodeProgress,
  selectedId,
  showLabels,
  reducedMotion,
  onSelect,
  children,
}: HardwareComponentProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const isSelected = selectedId === id;
  const isDimmed = selectedId !== null && !isSelected;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const safeDelta = Math.min(delta, 0.05);
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-6.0 * safeDelta);

    const targetX = THREE.MathUtils.lerp(
      assembledPos[0],
      explodedPos[0],
      explodeProgress
    );
    const targetY = THREE.MathUtils.lerp(
      assembledPos[1],
      explodedPos[1],
      explodeProgress
    );
    const targetZ = THREE.MathUtils.lerp(
      assembledPos[2],
      explodedPos[2],
      explodeProgress
    );

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      targetX,
      lerpFactor
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      lerpFactor
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetZ,
      lerpFactor
    );

    const targetScale = isSelected ? 1.07 : hovered ? 1.03 : isDimmed ? 0.94 : 1;
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, lerpFactor)
    );
  });

  return (
    <group
      ref={groupRef}
      position={assembledPos}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {children}

      {/* Selection / Hover Indicator Ring */}
      {isSelected || hovered ? (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.14, 0]}>
          <ringGeometry args={[0.52, 0.56, 32]} />
          <meshBasicMaterial
            color="#00D9FF"
            transparent
            opacity={isSelected ? 0.85 : 0.45}
          />
        </mesh>
      ) : null}

      {/* Readable Label */}
      {showLabels && (explodeProgress > 0.45 || isSelected || hovered) ? (
        <Html
          position={[0, 0.45, 0]}
          center
          style={{ pointerEvents: "none" }}
        >
          <div
            className={`whitespace-nowrap rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider transition-opacity ${
              isSelected
                ? "border-[#00D9FF] bg-[#050608]/95 text-[#00D9FF]"
                : isDimmed
                ? "border-[#C0C7D1]/15 bg-[#050608]/75 text-[#8B95A5]/65"
                : "border-[#C0C7D1]/30 bg-[#050608]/90 text-[#F5F5F5]"
            }`}
          >
            {label}
          </div>
        </Html>
      ) : null}
    </group>
  );
}
