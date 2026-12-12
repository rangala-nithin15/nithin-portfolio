"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface OceanSurfaceProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

export function OceanSurface({ reducedMotion, isMobile }: OceanSurfaceProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const segments = isMobile ? 16 : 24;

  useFrame((state) => {
    if (reducedMotion || !meshRef.current) return;
    const geom = meshRef.current.geometry;
    const posAttr = geom.attributes.position as THREE.BufferAttribute;
    if (!posAttr) return;

    const t = state.clock.getElapsedTime();

    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const wave =
        Math.sin(x * 1.4 + t * 1.6) * 0.045 +
        Math.cos(y * 1.8 + t * 1.2) * 0.035;
      posAttr.setZ(i, wave);
    }
    posAttr.needsUpdate = true;
    geom.computeVertexNormals();
  });

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0.02, -1.55]}
      receiveShadow
    >
      <planeGeometry args={[7.8, 3.8, segments, segments]} />
      <meshStandardMaterial
        color="#0E7490"
        emissive="#083344"
        emissiveIntensity={0.35}
        metalness={0.35}
        roughness={0.22}
        transparent
        opacity={0.92}
      />
    </mesh>
  );
}
