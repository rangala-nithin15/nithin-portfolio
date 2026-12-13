"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

interface CeilingBulbProps {
  lightOn: boolean;
  reducedMotion: boolean;
  shadowsEnabled: boolean;
  onToggle: () => void;
}

export function CeilingBulb({
  lightOn,
  reducedMotion,
  shadowsEnabled,
  onToggle,
}: CeilingBulbProps) {
  const [hovered, setHovered] = useState(false);
  const pointLightRef = useRef<THREE.PointLight>(null);
  const bulbMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const filamentMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const currentIntensityRef = useRef(lightOn ? 1 : 0);

  useFrame((_, delta) => {
    const target = lightOn ? 1 : 0;
    const lerpFactor = reducedMotion
      ? 1
      : 1 - Math.exp(-7.0 * Math.min(delta, 0.05));

    currentIntensityRef.current = THREE.MathUtils.lerp(
      currentIntensityRef.current,
      target,
      lerpFactor
    );
    const v = currentIntensityRef.current;

    if (pointLightRef.current) {
      pointLightRef.current.intensity = v * 12.5;
    }
    if (bulbMatRef.current) {
      bulbMatRef.current.emissiveIntensity = 0.08 + v * 2.4;
      bulbMatRef.current.opacity = 0.45 + v * 0.45;
    }
    if (filamentMatRef.current) {
      filamentMatRef.current.emissiveIntensity = 0.15 + v * 3.5;
    }
  });

  return (
    <group
      position={[0.15, 2.72, -0.15]}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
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
      {/* Ceiling Mounting Plate */}
      <mesh position={[0, 0.44, 0]}>
        <cylinderGeometry args={[0.14, 0.16, 0.04, 16]} />
        <meshStandardMaterial
          color={hovered ? "#00D9FF" : "#2D3644"}
          metalness={0.8}
          roughness={0.28}
        />
      </mesh>

      {/* Hanging Cord */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.44, 8]} />
        <meshStandardMaterial color="#181D26" roughness={0.65} />
      </mesh>

      {/* Brass / Metallic Bulb Holder */}
      <mesh position={[0, -0.02, 0]}>
        <cylinderGeometry args={[0.055, 0.07, 0.1, 14]} />
        <meshStandardMaterial
          color={hovered ? "#00D9FF" : "#C0C7D1"}
          metalness={0.88}
          roughness={0.24}
        />
      </mesh>

      {/* Visible Internal Filament Coil */}
      <mesh position={[0, -0.14, 0]}>
        <torusGeometry args={[0.032, 0.008, 8, 16]} />
        <meshStandardMaterial
          ref={filamentMatRef}
          color="#FFF1BC"
          emissive="#FFCF70"
          emissiveIntensity={lightOn ? 3.5 : 0.15}
        />
      </mesh>

      {/* Translucent Glass Bulb */}
      <mesh position={[0, -0.15, 0]}>
        <sphereGeometry args={[0.115, 18, 18]} />
        <meshStandardMaterial
          ref={bulbMatRef}
          color={lightOn ? "#FFF6D6" : "#CBD5E1"}
          emissive="#FFF1BC"
          emissiveIntensity={lightOn ? 2.4 : 0.08}
          roughness={0.18}
          metalness={0.05}
          transparent
          opacity={lightOn ? 0.9 : 0.45}
        />
      </mesh>

      {/* Warm Ceiling Illumination Light (3500K) */}
      <pointLight
        ref={pointLightRef}
        position={[0, -0.28, 0]}
        color="#FFF1BC"
        intensity={lightOn ? 12.5 : 0}
        distance={11}
        decay={1.6}
        castShadow={shadowsEnabled}
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
      />

      {hovered ? (
        <Html position={[0, -0.38, 0]} center style={{ pointerEvents: "none" }}>
          <div className="whitespace-nowrap rounded-sm border border-[#FFF1BC]/60 bg-[#050608]/95 px-2 py-0.5 font-mono text-[10px] text-[#FFF1BC]">
            {lightOn ? "Click to Turn Light Off" : "Click to Turn Light On"}
          </div>
        </Html>
      ) : null}
    </group>
  );
}
