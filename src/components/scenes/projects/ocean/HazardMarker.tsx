"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { REPORT_LOCATIONS, type DemoHazardReport } from "./types";

interface HazardMarkerProps {
  reports: DemoHazardReport[];
  selectedLocationId: string;
  reducedMotion: boolean;
}

const STATION_POS: [number, number, number] = [2.35, 1.1, 1.85];

export function HazardMarker({
  reports,
  selectedLocationId,
  reducedMotion,
}: HazardMarkerProps) {
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion || !pulseRef.current || reports.length === 0) return;
    const t = state.clock.getElapsedTime();
    const latest = reports[0];
    const loc = REPORT_LOCATIONS.find((l) => l.id === latest.locationId);
    if (!loc) return;

    const p = (t * 0.9) % 1;
    pulseRef.current.position.set(
      THREE.MathUtils.lerp(loc.position[0], STATION_POS[0], p),
      THREE.MathUtils.lerp(0.45, STATION_POS[1], p) + Math.sin(p * Math.PI) * 0.65,
      THREE.MathUtils.lerp(loc.position[2], STATION_POS[2], p)
    );
  });

  return (
    <group>
      {/* Target Location Indicators */}
      {REPORT_LOCATIONS.map((loc) => {
        const isSelected = loc.id === selectedLocationId;
        const activeReport = reports.find((r) => r.locationId === loc.id);

        return (
          <group key={loc.id} position={loc.position}>
            {/* Selection Ring */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
              <ringGeometry
                args={[
                  activeReport ? 0.42 : 0.24,
                  activeReport ? 0.5 : 0.29,
                  28,
                ]}
              />
              <meshBasicMaterial
                color={activeReport ? "#F59E0B" : isSelected ? "#00D9FF" : "#94A3B8"}
                transparent
                opacity={activeReport ? 0.9 : isSelected ? 0.8 : 0.35}
              />
            </mesh>

            {/* Floating GPS Marker Pin when reported */}
            {activeReport ? (
              <group position={[0, 0.45, 0]}>
                <mesh castShadow>
                  <octahedronGeometry args={[0.14, 0]} />
                  <meshStandardMaterial
                    color="#F59E0B"
                    emissive="#F59E0B"
                    emissiveIntensity={1.2}
                  />
                </mesh>
                <Html position={[0, 0.28, 0]} center style={{ pointerEvents: "none" }}>
                  <div className="whitespace-nowrap rounded-sm border border-[#F59E0B] bg-[#050608]/95 px-2 py-0.5 font-mono text-[10px] text-[#F59E0B] shadow-md">
                    {activeReport.hazard} · {loc.label}
                  </div>
                </Html>
              </group>
            ) : isSelected ? (
              <Html position={[0, 0.26, 0]} center style={{ pointerEvents: "none" }}>
                <div className="whitespace-nowrap rounded-sm border border-[#00D9FF]/60 bg-[#050608]/90 px-2 py-0.5 font-mono text-[10px] text-[#00D9FF]">
                  {loc.label}
                </div>
              </Html>
            ) : null}
          </group>
        );
      })}

      {/* Animated Transmission Signal Pulse to Monitoring Station */}
      {reports.length > 0 && !reducedMotion ? (
        <mesh ref={pulseRef}>
          <sphereGeometry args={[0.075, 12, 12]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={2.0}
          />
        </mesh>
      ) : null}
    </group>
  );
}
