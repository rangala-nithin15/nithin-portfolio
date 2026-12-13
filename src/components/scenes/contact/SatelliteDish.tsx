"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SatelliteDishProps {
  revealScale: number;
  selectedX: number | null;
  reducedMotion: boolean;
  shadowsEnabled: boolean;
}

export function SatelliteDish({
  revealScale,
  selectedX,
  reducedMotion,
  shadowsEnabled,
}: SatelliteDishProps) {
  const azimuthRef = useRef<THREE.Group>(null);

  // Curved parabolic reflector profile
  const dishGeometry = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 14; i++) {
      const r = (i / 14) * 1.15;
      const y = 0.34 * r * r;
      pts.push(new THREE.Vector2(r, y));
    }
    return new THREE.LatheGeometry(pts, 32);
  }, []);

  useEffect(() => {
    return () => {
      dishGeometry.dispose();
    };
  }, [dishGeometry]);

  useFrame((state, delta) => {
    if (!azimuthRef.current) return;
    const safeDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    const targetYaw =
      selectedX !== null
        ? selectedX * 0.18
        : reducedMotion
        ? 0.2
        : 0.2 + Math.sin(t * 0.45) * 0.25;

    azimuthRef.current.rotation.y = THREE.MathUtils.lerp(
      azimuthRef.current.rotation.y,
      targetYaw,
      reducedMotion ? 1 : 1 - Math.exp(-3.0 * safeDelta)
    );
  });

  if (revealScale <= 0.01) return null;

  return (
    <group position={[0, 0.14, -0.55]} scale={revealScale}>
      {/* Metallic Mounting Base & Azimuth Turntable */}
      <mesh position={[0, 0.12, 0]} castShadow={shadowsEnabled}>
        <cylinderGeometry args={[0.68, 0.78, 0.24, 24]} />
        <meshStandardMaterial color="#1F2632" metalness={0.82} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.52, 0.56, 0.08, 24]} />
        <meshStandardMaterial color="#C0C7D1" metalness={0.92} roughness={0.22} />
      </mesh>

      {/* Rotating Azimuth Assembly */}
      <group ref={azimuthRef} position={[0, 0.32, 0]}>
        {/* Structural Pedestal Column */}
        <mesh position={[0, 0.48, 0]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.24, 0.3, 0.96, 16]} />
          <meshStandardMaterial color="#2D3646" metalness={0.78} roughness={0.3} />
        </mesh>

        {/* Elevation Yoke Arms */}
        {[-0.3, 0.3].map((x, idx) => (
          <mesh key={idx} position={[x, 1.05, 0]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.1, 0.48, 0.24]} />
            <meshStandardMaterial color="#C0C7D1" metalness={0.9} roughness={0.22} />
          </mesh>
        ))}

        {/* Tilted Parabolic Dish & Feed Horn */}
        <group position={[0, 1.25, 0.1]} rotation={[0.72, 0, 0]}>
          {/* Back Hub */}
          <mesh position={[0, -0.06, 0]}>
            <cylinderGeometry args={[0.26, 0.32, 0.16, 16]} />
            <meshStandardMaterial color="#242C38" metalness={0.8} roughness={0.3} />
          </mesh>

          {/* Parabolic Reflector Dish */}
          <mesh
            geometry={dishGeometry}
            castShadow={shadowsEnabled}
            receiveShadow={shadowsEnabled}
          >
            <meshStandardMaterial
              color="#DCE3EC"
              metalness={0.88}
              roughness={0.22}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Rim Ring */}
          <mesh position={[0, 0.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.15, 0.025, 10, 36]} />
            <meshStandardMaterial color="#00D9FF" emissive="#00D9FF" emissiveIntensity={0.45} />
          </mesh>

          {/* Feed Horn Tripod Struts */}
          {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((angle, idx) => (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 0.45, 0.52, Math.sin(angle) * 0.45]}
              rotation={[Math.sin(angle) * 0.58, 0, -Math.cos(angle) * 0.58]}
            >
              <cylinderGeometry args={[0.016, 0.016, 0.95, 8]} />
              <meshStandardMaterial color="#C0C7D1" metalness={0.9} roughness={0.24} />
            </mesh>
          ))}

          {/* Central Feed Antenna Receiver */}
          <mesh position={[0, 0.9, 0]}>
            <cylinderGeometry args={[0.08, 0.12, 0.22, 16]} />
            <meshStandardMaterial color="#181F29" metalness={0.8} roughness={0.28} />
          </mesh>
          <mesh position={[0, 1.04, 0]}>
            <sphereGeometry args={[0.065, 12, 12]} />
            <meshStandardMaterial
              color="#00D9FF"
              emissive="#00D9FF"
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}
