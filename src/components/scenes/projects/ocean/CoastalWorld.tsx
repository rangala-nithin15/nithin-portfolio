"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { HazardMarker } from "./HazardMarker";
import { OceanSurface } from "./OceanSurface";
import type { DemoHazardReport, ReportLocationId } from "./types";

interface CoastalWorldProps {
  revealProgress: number;
  reports: DemoHazardReport[];
  selectedLocationId: ReportLocationId;
  reducedMotion: boolean;
  isMobile: boolean;
  shadowsEnabled: boolean;
}

function stage(progress: number, start: number, end: number): number {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  const t = (progress - start) / (end - start);
  return 1 - Math.pow(1 - t, 3);
}

export function CoastalWorld({
  revealProgress,
  reports,
  selectedLocationId,
  reducedMotion,
  isMobile,
  shadowsEnabled,
}: CoastalWorldProps) {
  const boat1Ref = useRef<THREE.Group>(null);
  const boat2Ref = useRef<THREE.Group>(null);

  const terrainScale = stage(revealProgress, 0.0, 0.35);
  const structureScale = stage(revealProgress, 0.28, 0.78);
  const markerVisible = revealProgress >= 0.65;

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (boat1Ref.current) {
      boat1Ref.current.position.y = 0.08 + Math.sin(t * 1.8) * 0.03;
      boat1Ref.current.rotation.z = Math.sin(t * 1.4) * 0.04;
    }
    if (boat2Ref.current) {
      boat2Ref.current.position.y = 0.08 + Math.cos(t * 1.6) * 0.03;
      boat2Ref.current.rotation.z = Math.cos(t * 1.2) * 0.04;
    }
  });

  return (
    <group>
      {/* 1. Coastal Terrain & Ocean */}
      <group scale={[terrainScale, 1, terrainScale]}>
        {/* Diorama Base */}
        <mesh position={[0, -0.1, 0]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[7.8, 0.2, 6.8]} />
          <meshStandardMaterial color="#18222E" roughness={0.85} />
        </mesh>

        {/* Sandy Beach */}
        <mesh position={[0, 0.04, 0.55]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[7.8, 0.1, 1.35]} />
          <meshStandardMaterial color="#D6BE8A" roughness={0.88} />
        </mesh>

        {/* Coastal Promenade & Road */}
        <mesh position={[0, 0.08, 2.15]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[7.8, 0.16, 2.2]} />
          <meshStandardMaterial color="#475569" roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.165, 1.55]}>
          <boxGeometry args={[7.6, 0.02, 0.55]} />
          <meshStandardMaterial color="#334155" roughness={0.85} />
        </mesh>

        {/* Animated Ocean Surface */}
        <OceanSurface reducedMotion={reducedMotion} isMobile={isMobile} />
      </group>

      {/* 2. Coastal Buildings, Monitoring Station & Boats */}
      <group scale={[1, structureScale, 1]}>
        {/* Coastal Buildings */}
        {[
          { x: -2.4, z: 2.5, w: 1.3, h: 1.0, d: 0.9, color: "#E2E8F0" },
          { x: -0.65, z: 2.55, w: 1.2, h: 1.35, d: 0.95, color: "#CBD5E1" },
          { x: 0.85, z: 2.55, w: 1.1, h: 0.9, d: 0.85, color: "#94A3B8" },
        ].map((b, idx) => (
          <group key={idx} position={[b.x, 0.16, b.z]}>
            <mesh position={[0, b.h / 2, 0]} castShadow={shadowsEnabled}>
              <boxGeometry args={[b.w, b.h, b.d]} />
              <meshStandardMaterial color={b.color} roughness={0.6} />
            </mesh>
            <mesh position={[0, b.h + 0.04, 0]}>
              <boxGeometry args={[b.w + 0.08, 0.08, b.d + 0.08]} />
              <meshStandardMaterial color="#0EA5E9" roughness={0.45} />
            </mesh>
          </group>
        ))}

        {/* Coastal Authority Monitoring Station */}
        <group position={[2.35, 0.16, 2.15]}>
          <mesh position={[0, 0.55, 0]} castShadow={shadowsEnabled}>
            <boxGeometry args={[1.35, 1.1, 1.05]} />
            <meshStandardMaterial color="#1E293B" metalness={0.4} roughness={0.5} />
          </mesh>
          {/* Telemetry Roof & Radar Antenna */}
          <mesh position={[0, 1.28, 0]}>
            <cylinderGeometry args={[0.04, 0.05, 0.45, 10]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 1.52, 0]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshStandardMaterial
              color="#00D9FF"
              emissive="#00D9FF"
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>

        {/* Harbor Pier */}
        <mesh position={[0.35, 0.14, -0.35]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.42, 0.08, 1.5]} />
          <meshStandardMaterial color="#92400E" roughness={0.8} />
        </mesh>

        {/* Floating Boats */}
        <group ref={boat1Ref} position={[-1.4, 0.08, -1.1]} rotation={[0, 0.25, 0]}>
          <mesh castShadow={shadowsEnabled}>
            <boxGeometry args={[0.56, 0.12, 0.24]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.45} />
          </mesh>
          <mesh position={[0.05, 0.12, 0]}>
            <boxGeometry args={[0.22, 0.12, 0.18]} />
            <meshStandardMaterial color="#0284C7" roughness={0.4} />
          </mesh>
        </group>

        <group ref={boat2Ref} position={[1.45, 0.08, -0.95]} rotation={[0, -0.35, 0]}>
          <mesh castShadow={shadowsEnabled}>
            <boxGeometry args={[0.48, 0.11, 0.22]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.45} />
          </mesh>
          <mesh position={[-0.04, 0.11, 0]}>
            <boxGeometry args={[0.2, 0.11, 0.16]} />
            <meshStandardMaterial color="#F97316" roughness={0.5} />
          </mesh>
        </group>
      </group>

      {/* 3. GPS Markers, Warning Zones & Transmission Signal */}
      {markerVisible ? (
        <HazardMarker
          reports={reports}
          selectedLocationId={selectedLocationId}
          reducedMotion={reducedMotion}
        />
      ) : null}
    </group>
  );
}
