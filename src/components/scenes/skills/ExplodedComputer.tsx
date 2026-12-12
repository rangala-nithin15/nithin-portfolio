"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  SKILL_HARDWARE_NODES,
  type HardwareComponentId,
} from "@/data/portfolio";
import { HardwareComponent } from "./HardwareComponent";

interface ExplodedComputerProps {
  explodeProgress: number;
  selectedId: HardwareComponentId | null;
  showLabels: boolean;
  reducedMotion: boolean;
  shadowsEnabled: boolean;
  onSelect: (id: HardwareComponentId) => void;
}

export function ExplodedComputer({
  explodeProgress,
  selectedId,
  showLabels,
  reducedMotion,
  shadowsEnabled,
  onSelect,
}: ExplodedComputerProps) {
  const coolingFanRef = useRef<THREE.Group>(null);
  const gpuFan1Ref = useRef<THREE.Mesh>(null);
  const gpuFan2Ref = useRef<THREE.Mesh>(null);
  const traceMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);

  const nodesMap = useMemo(() => {
    const map = new Map(SKILL_HARDWARE_NODES.map((n) => [n.id, n]));
    return map;
  }, []);

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      if (coolingFanRef.current) {
        coolingFanRef.current.rotation.y += safeDelta * 3.5;
      }
      if (gpuFan1Ref.current) {
        gpuFan1Ref.current.rotation.y += safeDelta * 4.2;
      }
      if (gpuFan2Ref.current) {
        gpuFan2Ref.current.rotation.y += safeDelta * 4.2;
      }
    }

    // Illuminate circuit traces as components separate
    traceMatsRef.current.forEach((mat, idx) => {
      if (!mat) return;
      const wave = reducedMotion
        ? 0.9
        : 0.6 + 0.4 * Math.sin(t * 2.5 + idx * 0.7);
      mat.emissiveIntensity = (0.35 + explodeProgress * 1.35) * wave;
    });
  });

  const dimFactor = (id: HardwareComponentId) =>
    selectedId !== null && selectedId !== id ? 0.38 : 1;

  const cpu = nodesMap.get("cpu")!;
  const motherboard = nodesMap.get("motherboard")!;
  const gpu = nodesMap.get("gpu")!;
  const ssd = nodesMap.get("ssd")!;
  const ram = nodesMap.get("ram")!;
  const mcu = nodesMap.get("microcontroller")!;
  const network = nodesMap.get("network")!;
  const cooling = nodesMap.get("cooling")!;

  return (
    <group rotation={[0.05, -0.32, 0]}>
      {/* 1. Motherboard */}
      <HardwareComponent
        id={motherboard.id}
        label={motherboard.hardwareName}
        assembledPos={motherboard.assembledPos}
        explodedPos={motherboard.explodedPos}
        explodeProgress={explodeProgress}
        selectedId={selectedId}
        showLabels={showLabels}
        reducedMotion={reducedMotion}
        onSelect={onSelect}
      >
        <mesh receiveShadow={shadowsEnabled} castShadow={shadowsEnabled}>
          <boxGeometry args={[3.4, 0.1, 2.9]} />
          <meshStandardMaterial
            color="#0D1015"
            metalness={0.55}
            roughness={0.45}
            transparent={dimFactor("motherboard") < 1}
            opacity={dimFactor("motherboard")}
          />
        </mesh>
        {/* CPU Socket Base */}
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[1.05, 0.06, 1.05]} />
          <meshStandardMaterial color="#1B222D" metalness={0.8} roughness={0.3} />
        </mesh>
        {/* PCIe & DIMM Slots */}
        <mesh position={[-0.95, 0.08, 0.65]}>
          <boxGeometry args={[1.25, 0.06, 0.1]} />
          <meshStandardMaterial color="#C0C7D1" metalness={0.88} roughness={0.25} />
        </mesh>
        <mesh position={[0.95, 0.08, -0.35]}>
          <boxGeometry args={[0.35, 0.06, 1.25]} />
          <meshStandardMaterial color="#1F2937" metalness={0.7} roughness={0.35} />
        </mesh>
        {/* Circuit Traces */}
        {[
          { pos: [-0.85, 0.058, 0] as [number, number, number], size: [1.3, 0.015, 0.035] as [number, number, number] },
          { pos: [0.85, 0.058, 0] as [number, number, number], size: [1.3, 0.015, 0.035] as [number, number, number] },
          { pos: [0, 0.058, 0.85] as [number, number, number], size: [0.035, 0.015, 1.1] as [number, number, number] },
          { pos: [0, 0.058, -0.85] as [number, number, number], size: [0.035, 0.015, 1.1] as [number, number, number] },
        ].map((t, idx) => (
          <mesh key={idx} position={t.pos}>
            <boxGeometry args={t.size} />
            <meshStandardMaterial
              ref={(el) => {
                if (el) traceMatsRef.current[idx] = el;
              }}
              color="#0B2A38"
              emissive="#00D9FF"
              emissiveIntensity={0.6}
            />
          </mesh>
        ))}
      </HardwareComponent>

      {/* 2. CPU Core */}
      <HardwareComponent
        id={cpu.id}
        label={cpu.hardwareName}
        assembledPos={cpu.assembledPos}
        explodedPos={cpu.explodedPos}
        explodeProgress={explodeProgress}
        selectedId={selectedId}
        showLabels={showLabels}
        reducedMotion={reducedMotion}
        onSelect={onSelect}
      >
        <mesh castShadow={shadowsEnabled}>
          <boxGeometry args={[0.88, 0.07, 0.88]} />
          <meshStandardMaterial color="#121D28" metalness={0.75} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.06, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.66, 0.08, 0.66]} />
          <meshStandardMaterial color="#C0C7D1" metalness={0.94} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.105, 0]}>
          <boxGeometry args={[0.28, 0.02, 0.28]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={1.6}
          />
        </mesh>
      </HardwareComponent>

      {/* 3. GPU Module */}
      <HardwareComponent
        id={gpu.id}
        label={gpu.hardwareName}
        assembledPos={gpu.assembledPos}
        explodedPos={gpu.explodedPos}
        explodeProgress={explodeProgress}
        selectedId={selectedId}
        showLabels={showLabels}
        reducedMotion={reducedMotion}
        onSelect={onSelect}
      >
        <mesh castShadow={shadowsEnabled}>
          <boxGeometry args={[1.38, 0.22, 0.62]} />
          <meshStandardMaterial color="#171D26" metalness={0.82} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.115, 0]}>
          <boxGeometry args={[1.32, 0.02, 0.56]} />
          <meshStandardMaterial color="#C0C7D1" metalness={0.92} roughness={0.22} />
        </mesh>
        <mesh ref={gpuFan1Ref} position={[-0.34, 0.13, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.02, 16]} />
          <meshStandardMaterial color="#0D1015" metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh ref={gpuFan2Ref} position={[0.34, 0.13, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.02, 16]} />
          <meshStandardMaterial color="#0D1015" metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.02, 0.315]}>
          <boxGeometry args={[0.9, 0.03, 0.015]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={1.4}
          />
        </mesh>
      </HardwareComponent>

      {/* 4. NVMe SSD */}
      <HardwareComponent
        id={ssd.id}
        label={ssd.hardwareName}
        assembledPos={ssd.assembledPos}
        explodedPos={ssd.explodedPos}
        explodeProgress={explodeProgress}
        selectedId={selectedId}
        showLabels={showLabels}
        reducedMotion={reducedMotion}
        onSelect={onSelect}
      >
        <mesh castShadow={shadowsEnabled}>
          <boxGeometry args={[0.85, 0.05, 0.28]} />
          <meshStandardMaterial color="#0D1015" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0.04, 0.04, 0]}>
          <boxGeometry args={[0.62, 0.04, 0.24]} />
          <meshStandardMaterial color="#C0C7D1" metalness={0.9} roughness={0.22} />
        </mesh>
        <mesh position={[-0.22, 0.04, 0]}>
          <boxGeometry args={[0.16, 0.045, 0.16]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={0.8}
          />
        </mesh>
      </HardwareComponent>

      {/* 5. RAM Modules (Twin Sticks) */}
      <HardwareComponent
        id={ram.id}
        label={ram.hardwareName}
        assembledPos={ram.assembledPos}
        explodedPos={ram.explodedPos}
        explodeProgress={explodeProgress}
        selectedId={selectedId}
        showLabels={showLabels}
        reducedMotion={reducedMotion}
        onSelect={onSelect}
      >
        {[-0.08, 0.08].map((xOffset, idx) => (
          <group key={idx} position={[xOffset, 0, 0]}>
            <mesh castShadow={shadowsEnabled}>
              <boxGeometry args={[0.07, 0.34, 1.15]} />
              <meshStandardMaterial
                color="#1E2530"
                metalness={0.85}
                roughness={0.26}
              />
            </mesh>
            <mesh position={[0, 0.18, 0]}>
              <boxGeometry args={[0.05, 0.03, 1.12]} />
              <meshStandardMaterial
                color="#00D9FF"
                emissive="#00D9FF"
                emissiveIntensity={1.2}
              />
            </mesh>
          </group>
        ))}
      </HardwareComponent>

      {/* 6. Microcontroller (ESP32) */}
      <HardwareComponent
        id={mcu.id}
        label={mcu.hardwareName}
        assembledPos={mcu.assembledPos}
        explodedPos={mcu.explodedPos}
        explodeProgress={explodeProgress}
        selectedId={selectedId}
        showLabels={showLabels}
        reducedMotion={reducedMotion}
        onSelect={onSelect}
      >
        <mesh castShadow={shadowsEnabled}>
          <boxGeometry args={[0.52, 0.05, 0.88]} />
          <meshStandardMaterial color="#0C1821" metalness={0.6} roughness={0.38} />
        </mesh>
        {/* RF Shield */}
        <mesh position={[0, 0.05, -0.22]}>
          <boxGeometry args={[0.32, 0.06, 0.32]} />
          <meshStandardMaterial color="#C0C7D1" metalness={0.94} roughness={0.18} />
        </mesh>
        {/* USB-C Port */}
        <mesh position={[0, 0.04, 0.42]}>
          <boxGeometry args={[0.14, 0.05, 0.1]} />
          <meshStandardMaterial color="#C0C7D1" metalness={0.92} roughness={0.22} />
        </mesh>
        {/* Status LED */}
        <mesh position={[0.14, 0.04, 0.18]}>
          <boxGeometry args={[0.05, 0.03, 0.05]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={1.8}
          />
        </mesh>
      </HardwareComponent>

      {/* 7. Network Module */}
      <HardwareComponent
        id={network.id}
        label={network.hardwareName}
        assembledPos={network.assembledPos}
        explodedPos={network.explodedPos}
        explodeProgress={explodeProgress}
        selectedId={selectedId}
        showLabels={showLabels}
        reducedMotion={reducedMotion}
        onSelect={onSelect}
      >
        <mesh castShadow={shadowsEnabled}>
          <boxGeometry args={[0.58, 0.06, 0.42]} />
          <meshStandardMaterial color="#121820" metalness={0.75} roughness={0.32} />
        </mesh>
        {/* Dual RF Connectors */}
        {[-0.14, 0.14].map((x, idx) => (
          <mesh key={idx} position={[x, 0.05, -0.16]}>
            <cylinderGeometry args={[0.03, 0.03, 0.08, 12]} />
            <meshStandardMaterial color="#C0C7D1" metalness={0.95} roughness={0.18} />
          </mesh>
        ))}
      </HardwareComponent>

      {/* 8. Cooling & Developer Terminal */}
      <HardwareComponent
        id={cooling.id}
        label={cooling.hardwareName}
        assembledPos={cooling.assembledPos}
        explodedPos={cooling.explodedPos}
        explodeProgress={explodeProgress}
        selectedId={selectedId}
        showLabels={showLabels}
        reducedMotion={reducedMotion}
        onSelect={onSelect}
      >
        <mesh castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.42, 0.46, 0.24, 24]} />
          <meshStandardMaterial color="#181F29" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Metallic Heatsink Ring */}
        <mesh position={[0, 0.13, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.38, 0.03, 12, 32]} />
          <meshStandardMaterial color="#C0C7D1" metalness={0.94} roughness={0.2} />
        </mesh>
        {/* Spinning Fan Blades */}
        <group ref={coolingFanRef} position={[0, 0.14, 0]}>
          {[0, 1, 2, 3].map((idx) => (
            <mesh key={idx} rotation={[0, (idx * Math.PI) / 2, 0]}>
              <boxGeometry args={[0.64, 0.02, 0.09]} />
              <meshStandardMaterial color="#00D9FF" metalness={0.5} roughness={0.3} />
            </mesh>
          ))}
        </group>
      </HardwareComponent>
    </group>
  );
}
