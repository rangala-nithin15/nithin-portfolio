"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { CareerMilestoneId } from "@/data/portfolio";

interface FloatingCompanyLogoProps {
  id: CareerMilestoneId;
  accentColor: string;
  platformY: number;
  logoProgress: number;
  lightProgress: number;
  isSelected: boolean;
  isHovered: boolean;
  isDimmed: boolean;
  reducedMotion: boolean;
  onSelect: () => void;
  onHoverChange: (hovered: boolean) => void;
}

function createEmblemGeometry(id: CareerMilestoneId): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();

  if (id === "education") {
    // Architectural diamond crest
    shape.moveTo(0, 0.36);
    shape.lineTo(0.32, 0);
    shape.lineTo(0, -0.36);
    shape.lineTo(-0.32, 0);
    shape.closePath();

    const hole = new THREE.Path();
    hole.moveTo(0, 0.16);
    hole.lineTo(0.14, 0);
    hole.lineTo(0, -0.16);
    hole.lineTo(-0.14, 0);
    hole.closePath();
    shape.holes.push(hole);
  } else if (id === "oasys") {
    // Hexagonal IoT node emblem
    const r = 0.34;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();

    const hole = new THREE.Path();
    const ir = 0.15;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const x = Math.cos(a) * ir;
      const y = Math.sin(a) * ir;
      if (i === 0) hole.moveTo(x, y);
      else hole.lineTo(x, y);
    }
    hole.closePath();
    shape.holes.push(hole);
  } else if (id === "novacis") {
    // Layered architectural chevron emblem
    shape.moveTo(-0.32, 0.22);
    shape.lineTo(0, 0.36);
    shape.lineTo(0.32, 0.22);
    shape.lineTo(0.32, -0.05);
    shape.lineTo(0, 0.1);
    shape.lineTo(-0.32, -0.05);
    shape.closePath();
  } else if (id === "dreampi") {
    // Stepped software architecture emblem
    shape.moveTo(-0.32, -0.26);
    shape.lineTo(0.32, -0.26);
    shape.lineTo(0.32, 0.04);
    shape.lineTo(0.08, 0.04);
    shape.lineTo(0.08, 0.32);
    shape.lineTo(-0.32, 0.32);
    shape.closePath();
  } else {
    // Ascending prism beacon for Future Direction
    shape.moveTo(0, 0.42);
    shape.lineTo(0.28, -0.22);
    shape.lineTo(0, -0.1);
    shape.lineTo(-0.28, -0.22);
    shape.closePath();
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 3,
  });
  geo.center();
  return geo;
}

export function FloatingCompanyLogo({
  id,
  accentColor,
  platformY,
  logoProgress,
  lightProgress,
  isSelected,
  isHovered,
  isDimmed,
  reducedMotion,
  onSelect,
  onHoverChange,
}: FloatingCompanyLogoProps) {
  const emblemRef = useRef<THREE.Group>(null);
  const geometry = useMemo(() => createEmblemGeometry(id), [id]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    if (!emblemRef.current || logoProgress <= 0.01) return;
    const t = state.clock.getElapsedTime();
    const safeDelta = Math.min(delta, 0.05);

    const floatOffset = reducedMotion ? 0 : Math.sin(t * 1.8 + platformY) * 0.08;
    emblemRef.current.position.y = platformY + 0.72 + floatOffset;

    if (!reducedMotion) {
      emblemRef.current.rotation.y += safeDelta * (isSelected ? 0.9 : 0.45);
    }
  });

  if (logoProgress <= 0.01) return null;

  const intensityMultiplier = isSelected ? 1.8 : isHovered ? 1.4 : isDimmed ? 0.35 : 1.0;

  return (
    <group>
      {/* Floating Extruded 3D Emblem */}
      <group
        ref={emblemRef}
        position={[0, platformY + 0.72, 0]}
        scale={logoProgress * (isSelected ? 1.16 : isHovered ? 1.08 : 1)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHoverChange(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          onHoverChange(false);
          document.body.style.cursor = "auto";
        }}
      >
        <mesh geometry={geometry} castShadow>
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.65 * intensityMultiplier}
            metalness={0.72}
            roughness={0.22}
            transparent={isDimmed}
            opacity={isDimmed ? 0.45 : 1}
          />
        </mesh>
      </group>

      {/* Colored Light Pool on Tower Platform */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, platformY + 0.045, 0]}
      >
        <circleGeometry args={[0.62, 32]} />
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={0.24 * lightProgress * intensityMultiplier}
        />
      </mesh>

      {/* Localized Colored Point Light */}
      <pointLight
        position={[0, platformY + 0.65, 0]}
        color={accentColor}
        intensity={1.6 * lightProgress * intensityMultiplier}
        distance={3.2}
        decay={2}
      />
    </group>
  );
}
