"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { GestureVisualizer } from "./GestureVisualizer";
import { RelayModule } from "./RelayModule";
import type { SmartHomeState } from "./types";

interface SmartHomeProps {
  revealProgress: number;
  state: SmartHomeState;
  reducedMotion: boolean;
  shadowsEnabled: boolean;
}

function stage(progress: number, start: number, end: number): number {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  const t = (progress - start) / (end - start);
  return 1 - Math.pow(1 - t, 3);
}

export function SmartHome({
  revealProgress,
  state,
  reducedMotion,
  shadowsEnabled,
}: SmartHomeProps) {
  const fanBladesRef = useRef<THREE.Group>(null);

  const floorScale = stage(revealProgress, 0.0, 0.3);
  const roomScale = stage(revealProgress, 0.25, 0.72);
  const techScale = stage(revealProgress, 0.58, 1.0);

  useFrame((_, delta) => {
    if (!fanBladesRef.current || !state.fanOn || reducedMotion) return;
    fanBladesRef.current.rotation.y += Math.min(delta, 0.05) * 6.5;
  });

  return (
    <group>
      {/* 1. Smart Home Cutaway Floor */}
      <group scale={[floorScale, 1, floorScale]}>
        <mesh position={[0, -0.06, 0]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[6.4, 0.12, 5.4]} />
          <meshStandardMaterial color="#1F2937" roughness={0.75} />
        </mesh>
        {/* Warm Interior Area Rug */}
        <mesh position={[-0.3, 0.01, -0.25]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[3.2, 0.02, 2.3]} />
          <meshStandardMaterial color="#334155" roughness={0.9} />
        </mesh>
      </group>

      {/* 2. Interior Walls, Window, Furniture, Fan, Light & Demo Appliance */}
      <group scale={[1, roomScale, 1]}>
        {/* Back Wall */}
        <mesh position={[0, 1.4, -2.6]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[6.4, 2.8, 0.16]} />
          <meshStandardMaterial color="#27303F" roughness={0.78} />
        </mesh>
        {/* Left Wall */}
        <mesh position={[-3.12, 1.4, 0]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[0.16, 2.8, 5.4]} />
          <meshStandardMaterial color="#2D3748" roughness={0.78} />
        </mesh>

        {/* Window */}
        <mesh position={[1.1, 1.65, -2.5]}>
          <boxGeometry args={[1.6, 1.1, 0.06]} />
          <meshStandardMaterial
            color="#0F293A"
            emissive="#38BDF8"
            emissiveIntensity={0.35}
          />
        </mesh>

        {/* Sofa */}
        <group position={[-0.75, 0.22, -1.65]}>
          <mesh castShadow={shadowsEnabled}>
            <boxGeometry args={[2.1, 0.42, 0.85]} />
            <meshStandardMaterial color="#475569" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.34, -0.32]} castShadow={shadowsEnabled}>
            <boxGeometry args={[2.1, 0.52, 0.2]} />
            <meshStandardMaterial color="#475569" roughness={0.8} />
          </mesh>
        </group>

        {/* Coffee Table */}
        <mesh position={[-0.75, 0.24, -0.35]} castShadow={shadowsEnabled}>
          <boxGeometry args={[1.25, 0.08, 0.65]} />
          <meshStandardMaterial color="#92400E" roughness={0.65} />
        </mesh>

        {/* CH1: Smart Room Light Fixture */}
        <group position={[-2.35, 0.02, -1.75]}>
          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.04, 0.05, 1.7, 10]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 1.75, 0]}>
            <coneGeometry args={[0.26, 0.32, 16]} />
            <meshStandardMaterial
              color={state.lightOn ? "#FEF08A" : "#475569"}
              emissive={state.lightOn ? "#FACC15" : "#000000"}
              emissiveIntensity={state.lightOn ? 1.8 : 0}
            />
          </mesh>
          {state.lightOn ? (
            <pointLight
              position={[0, 1.55, 0.2]}
              color="#FEF08A"
              intensity={4.2}
              distance={6.5}
              decay={2}
            />
          ) : null}
        </group>

        {/* CH2: Smart Ceiling Fan */}
        <group position={[-0.35, 2.55, -0.25]}>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.24, 10]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.85} roughness={0.25} />
          </mesh>
          <group ref={fanBladesRef}>
            <mesh>
              <cylinderGeometry args={[0.14, 0.14, 0.08, 16]} />
              <meshStandardMaterial
                color={state.fanOn ? "#00D9FF" : "#64748B"}
                emissive={state.fanOn ? "#00D9FF" : "#000000"}
                emissiveIntensity={state.fanOn ? 0.8 : 0}
              />
            </mesh>
            {[0, 1, 2, 3].map((idx) => (
              <mesh key={idx} rotation={[0, (idx * Math.PI) / 2, 0]}>
                <boxGeometry args={[1.45, 0.025, 0.14]} />
                <meshStandardMaterial color="#E2E8F0" roughness={0.4} />
              </mesh>
            ))}
          </group>
        </group>

        {/* CH3: Demonstration Smart Appliance Console */}
        <group position={[1.45, 0.45, -2.05]}>
          <mesh castShadow={shadowsEnabled}>
            <boxGeometry args={[1.25, 0.82, 0.48]} />
            <meshStandardMaterial color="#1E293B" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.1, 0.25]}>
            <planeGeometry args={[1.05, 0.52]} />
            <meshStandardMaterial
              color={state.applianceOn ? "#0EA5E9" : "#0F172A"}
              emissive={state.applianceOn ? "#00D9FF" : "#000000"}
              emissiveIntensity={state.applianceOn ? 1.4 : 0}
            />
          </mesh>
        </group>
      </group>

      {/* 3. Gesture Visualizer, ESP32 & 4-Channel Relay */}
      {techScale > 0.1 ? (
        <group scale={techScale}>
          <GestureVisualizer
            activeChannel={state.activeChannel}
            activeLabel={state.activeLabel}
            reducedMotion={reducedMotion}
          />
          <RelayModule state={state} reducedMotion={reducedMotion} />
        </group>
      ) : null}
    </group>
  );
}
