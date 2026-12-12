"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { SmartHomeState } from "./types";

interface RelayModuleProps {
  state: SmartHomeState;
  reducedMotion: boolean;
}

export function RelayModule({ state, reducedMotion }: RelayModuleProps) {
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((clockState) => {
    if (reducedMotion || !pulseRef.current || !state.activeChannel) return;
    const t = clockState.clock.getElapsedTime();
    const p = (t * 1.4) % 1;
    // Animate signal from gesture visualizer (-2.15, 0.7, 1.55) to ESP32 (2.25, 0.4, 1.35)
    pulseRef.current.position.set(
      THREE.MathUtils.lerp(-2.15, 2.25, p),
      0.42 + Math.sin(p * Math.PI) * 0.25,
      THREE.MathUtils.lerp(1.55, 1.35, p)
    );
  });

  const channels = [
    { ch: 1, on: state.lightOn, z: -0.24 },
    { ch: 2, on: state.fanOn, z: -0.08 },
    { ch: 3, on: state.applianceOn, z: 0.08 },
    { ch: 4, on: false, z: 0.24 },
  ];

  return (
    <group>
      {/* Hardware Control Bench (ESP32 + 4-Channel Relay) */}
      <group position={[2.25, 0.14, 1.25]}>
        {/* Bench Base */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[1.45, 0.14, 1.35]} />
          <meshStandardMaterial color="#1E293B" roughness={0.6} />
        </mesh>

        {/* ESP32 Dev Board */}
        <group position={[-0.36, 0.1, 0.1]}>
          <mesh>
            <boxGeometry args={[0.38, 0.04, 0.72]} />
            <meshStandardMaterial color="#0F3B4C" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.04, -0.15]}>
            <boxGeometry args={[0.24, 0.04, 0.24]} />
            <meshStandardMaterial color="#D4DCE6" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>

        {/* 4-Channel Relay Module */}
        <group position={[0.3, 0.1, 0]}>
          <mesh>
            <boxGeometry args={[0.48, 0.04, 0.82]} />
            <meshStandardMaterial color="#1E3A8A" roughness={0.5} />
          </mesh>
          {channels.map((c) => (
            <group key={c.ch} position={[0, 0.07, c.z]}>
              <mesh>
                <boxGeometry args={[0.24, 0.1, 0.12]} />
                <meshStandardMaterial color="#2563EB" roughness={0.45} />
              </mesh>
              {/* Channel Status LED */}
              <mesh position={[-0.17, -0.02, 0]}>
                <sphereGeometry args={[0.024, 10, 10]} />
                <meshStandardMaterial
                  color={c.on ? "#10B981" : "#475569"}
                  emissive={c.on ? "#10B981" : "#000000"}
                  emissiveIntensity={c.on ? 2.0 : 0}
                />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* Signal Pulse from Gesture Visualizer to ESP32 */}
      {state.activeChannel && !reducedMotion ? (
        <mesh ref={pulseRef}>
          <sphereGeometry args={[0.06, 10, 10]} />
          <meshStandardMaterial
            color="#10B981"
            emissive="#10B981"
            emissiveIntensity={2.0}
          />
        </mesh>
      ) : null}
    </group>
  );
}
