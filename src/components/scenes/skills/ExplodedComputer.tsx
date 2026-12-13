"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  SKILL_HARDWARE_NODES,
  type HardwareComponentId,
} from "@/data/portfolio";
import { HardwareComponent } from "./HardwareComponent";
import {
  AxialFan,
  InstancedPinRow,
  createSilkscreenTexture,
} from "./HardwareParts";

export type RgbPreset = "rainbow" | "ice-blue" | "cyber-purple" | "fire" | "off";

interface ExplodedComputerProps {
  explodeProgress: number;
  selectedId: HardwareComponentId | null;
  showLabels: boolean;
  rgbPreset: RgbPreset;
  reducedMotion: boolean;
  shadowsEnabled: boolean;
  onSelect: (id: HardwareComponentId) => void;
}

export function ExplodedComputer({
  explodeProgress,
  selectedId,
  showLabels,
  rgbPreset,
  reducedMotion,
  shadowsEnabled,
  onSelect,
}: ExplodedComputerProps) {
  const coolingFanRef = useRef<THREE.Group>(null);
  const gpuFan1Ref = useRef<THREE.Group>(null);
  const gpuFan2Ref = useRef<THREE.Group>(null);
  const traceMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const rgbMatsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const mbCapsRef = useRef<THREE.InstancedMesh>(null);
  const coolingFinsRef = useRef<THREE.InstancedMesh>(null);
  const tempColor = useMemo(() => new THREE.Color(), []);

  const nodesMap = useMemo(
    () => new Map(SKILL_HARDWARE_NODES.map((n) => [n.id, n])),
    []
  );

  // Procedural PCB & IHS textures (disposed on unmount)
  const mbTexture = useMemo(
    () =>
      createSilkscreenTexture(
        "#132B23",
        "rgba(217, 155, 67, 0.25)",
        "NITHIN-ATX // REV 2.0",
        "FULL-STACK ARCHITECTURE"
      ),
    []
  );
  const cpuTexture = useMemo(
    () =>
      createSilkscreenTexture(
        "#D4DCE6",
        "rgba(110, 125, 145, 0.16)",
        "CORE x64",
        "PY · JS · C · JAVA · C++"
      ),
    []
  );
  const ssdTexture = useMemo(
    () =>
      createSilkscreenTexture(
        "#132830",
        "rgba(229, 184, 75, 0.22)",
        "NVMe M.2",
        "MONGODB · MYSQL · SQL"
      ),
    []
  );
  const espTexture = useMemo(
    () =>
      createSilkscreenTexture(
        "#0E3240",
        "rgba(229, 184, 75, 0.26)",
        "ESP32-WROOM",
        "IOT & EMBEDDED"
      ),
    []
  );

  useEffect(() => {
    return () => {
      mbTexture.dispose();
      cpuTexture.dispose();
      ssdTexture.dispose();
      espTexture.dispose();
    };
  }, [mbTexture, cpuTexture, ssdTexture, espTexture]);

  // Instanced Motherboard Capacitors
  const mbCapPositions = useMemo<[number, number, number][]>(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 6; i++) {
      pts.push([-0.78 + i * 0.2, 0.09, -0.78]);
      pts.push([-0.78, 0.09, -0.58 + i * 0.2]);
    }
    return pts;
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    if (mbCapsRef.current) {
      mbCapPositions.forEach(([x, y, z], idx) => {
        dummy.position.set(x, y, z);
        dummy.updateMatrix();
        mbCapsRef.current?.setMatrixAt(idx, dummy.matrix);
      });
      mbCapsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (coolingFinsRef.current) {
      for (let i = 0; i < 8; i++) {
        dummy.position.set(0, -0.06 + i * 0.028, 0);
        dummy.updateMatrix();
        coolingFinsRef.current.setMatrixAt(i, dummy.matrix);
      }
      coolingFinsRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [mbCapPositions]);

  // ESP32 GPIO Pin Rows
  const espPins = useMemo<[number, number, number][]>(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 10; i++) {
      const z = -0.34 + i * 0.075;
      pts.push([-0.22, -0.03, z]);
      pts.push([0.22, -0.03, z]);
    }
    return pts;
  }, []);

  // RAM Gold Contact Fingers
  const ramFingers = useMemo<[number, number, number][]>(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 12; i++) {
      pts.push([0, -0.185, -0.46 + i * 0.084]);
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      if (coolingFanRef.current) coolingFanRef.current.rotation.y += safeDelta * 4.5;
      if (gpuFan1Ref.current) gpuFan1Ref.current.rotation.y += safeDelta * 5.2;
      if (gpuFan2Ref.current) gpuFan2Ref.current.rotation.y += safeDelta * 5.2;
    }

    traceMatsRef.current.forEach((mat, idx) => {
      if (!mat) return;
      const wave = reducedMotion
        ? 0.9
        : 0.65 + 0.35 * Math.sin(t * 2.4 + idx * 0.7);
      mat.emissiveIntensity =
        rgbPreset === "off" ? 0 : (0.45 + explodeProgress * 0.95) * wave;
    });

    // Zero-React-state animated RGB gradient updates
    rgbMatsRef.current.forEach((mat, idx) => {
      if (!mat) return;
      if (rgbPreset === "off") {
        mat.color.set("#2D3542");
        mat.emissive.set("#000000");
        mat.emissiveIntensity = 0;
        return;
      }

      const phase = reducedMotion ? idx * 0.14 : t * 0.14 + idx * 0.12;
      if (rgbPreset === "rainbow") {
        tempColor.setHSL(phase % 1, 0.92, 0.56);
      } else if (rgbPreset === "ice-blue") {
        const mix = reducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(t * 1.8 + idx);
        tempColor.set("#00D9FF").lerp(new THREE.Color("#3B82F6"), mix);
      } else if (rgbPreset === "cyber-purple") {
        const mix = reducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(t * 1.8 + idx);
        tempColor.set("#A855F7").lerp(new THREE.Color("#EC4899"), mix);
      } else {
        const mix = reducedMotion ? 0.5 : 0.5 + 0.5 * Math.sin(t * 1.8 + idx);
        tempColor.set("#F97316").lerp(new THREE.Color("#EF4444"), mix);
      }

      mat.color.copy(tempColor);
      mat.emissive.copy(tempColor);
      mat.emissiveIntensity = 1.45;
    });
  });

  const cpu = nodesMap.get("cpu")!;
  const motherboard = nodesMap.get("motherboard")!;
  const gpu = nodesMap.get("gpu")!;
  const ssd = nodesMap.get("ssd")!;
  const ram = nodesMap.get("ram")!;
  const mcu = nodesMap.get("microcontroller")!;
  const network = nodesMap.get("network")!;
  const cooling = nodesMap.get("cooling")!;

  return (
    <group rotation={[0.04, -0.35, 0]}>
      {/* 1. MOTHERBOARD */}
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
        {/* Emerald/Graphite PCB */}
        <mesh receiveShadow={shadowsEnabled} castShadow={shadowsEnabled}>
          <boxGeometry args={[3.5, 0.09, 3.0]} />
          <meshStandardMaterial
            map={mbTexture}
            color="#264D3E"
            metalness={0.28}
            roughness={0.55}
          />
        </mesh>

        {/* Gold Mounting Standoffs (4 corners) */}
        {[
          [-1.58, 0.055, -1.34],
          [1.58, 0.055, -1.34],
          [-1.58, 0.055, 1.34],
          [1.58, 0.055, 1.34],
        ].map(([x, y, z], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <cylinderGeometry args={[0.06, 0.06, 0.03, 14]} />
            <meshStandardMaterial color="#E5B84B" metalness={0.92} roughness={0.2} />
          </mesh>
        ))}

        {/* CPU Socket & Retention Bracket */}
        <mesh position={[0, 0.065, 0]}>
          <boxGeometry args={[1.08, 0.045, 1.08]} />
          <meshStandardMaterial color="#2C3542" metalness={0.75} roughness={0.32} />
        </mesh>
        <mesh position={[0, 0.092, 0]}>
          <boxGeometry args={[0.96, 0.015, 0.96]} />
          <meshStandardMaterial color="#D4DCE6" metalness={0.92} roughness={0.22} />
        </mesh>

        {/* 4 DIMM RAM Slots */}
        {[0.76, 0.9, 1.04, 1.18].map((x, idx) => (
          <mesh key={idx} position={[x, 0.075, -0.35]}>
            <boxGeometry args={[0.06, 0.06, 1.25]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? "#2A323D" : "#8B95A5"}
              metalness={0.55}
              roughness={0.4}
            />
          </mesh>
        ))}

        {/* 2 Metallic-Reinforced PCIe x16 Slots */}
        {[0.58, 0.96].map((z, idx) => (
          <mesh key={idx} position={[-0.78, 0.075, z]}>
            <boxGeometry args={[1.45, 0.06, 0.1]} />
            <meshStandardMaterial color="#D2DAE4" metalness={0.9} roughness={0.24} />
          </mesh>
        ))}

        {/* VRM Heatsinks (Top & Left) */}
        <mesh position={[0, 0.14, -1.08]} castShadow={shadowsEnabled}>
          <boxGeometry args={[1.45, 0.19, 0.28]} />
          <meshStandardMaterial color="#384352" metalness={0.86} roughness={0.26} />
        </mesh>
        <mesh position={[-1.08, 0.14, -0.15]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.28, 0.19, 1.45]} />
          <meshStandardMaterial color="#D2DAE4" metalness={0.9} roughness={0.24} />
        </mesh>

        {/* Rear I/O Shield & Ports */}
        <mesh position={[-1.56, 0.18, -0.65]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.32, 0.28, 1.1]} />
          <meshStandardMaterial color="#4A5566" metalness={0.82} roughness={0.28} />
        </mesh>

        {/* 24-Pin ATX & 8-Pin EPS Power Connectors */}
        <mesh position={[1.52, 0.1, -0.2]}>
          <boxGeometry args={[0.16, 0.12, 0.56]} />
          <meshStandardMaterial color="#232A34" metalness={0.3} roughness={0.6} />
        </mesh>
        <mesh position={[-0.65, 0.1, -1.34]}>
          <boxGeometry args={[0.28, 0.12, 0.16]} />
          <meshStandardMaterial color="#232A34" metalness={0.3} roughness={0.6} />
        </mesh>

        {/* Chipset Heatsink */}
        <mesh position={[0.92, 0.085, 0.72]}>
          <boxGeometry args={[0.68, 0.08, 0.68]} />
          <meshStandardMaterial color="#D2DAE4" metalness={0.9} roughness={0.24} />
        </mesh>

        {/* Instanced SMD Capacitors */}
        <instancedMesh
          ref={mbCapsRef}
          args={[undefined, undefined, mbCapPositions.length]}
        >
          <cylinderGeometry args={[0.042, 0.042, 0.09, 12]} />
          <meshStandardMaterial color="#D8DFE8" metalness={0.92} roughness={0.2} />
        </instancedMesh>

        {/* Subtle RGB Motherboard Accent Strip */}
        <mesh position={[1.45, 0.055, 0.72]}>
          <boxGeometry args={[0.04, 0.02, 0.95]} />
          <meshStandardMaterial
            ref={(el) => {
              if (el) rgbMatsRef.current[0] = el;
            }}
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={1.4}
          />
        </mesh>

        {/* Copper / Cyan Bus Traces */}
        {[
          { pos: [-0.88, 0.05, 0] as [number, number, number], size: [1.3, 0.012, 0.03] as [number, number, number] },
          { pos: [0.88, 0.05, 0] as [number, number, number], size: [1.3, 0.012, 0.03] as [number, number, number] },
          { pos: [0, 0.05, 0.86] as [number, number, number], size: [0.03, 0.012, 1.1] as [number, number, number] },
          { pos: [0, 0.05, -0.86] as [number, number, number], size: [0.03, 0.012, 1.1] as [number, number, number] },
        ].map((tr, idx) => (
          <mesh key={idx} position={tr.pos}>
            <boxGeometry args={tr.size} />
            <meshStandardMaterial
              ref={(el) => {
                if (el) traceMatsRef.current[idx] = el;
              }}
              color="#D97745"
              emissive="#00D9FF"
              emissiveIntensity={0.6}
              metalness={0.75}
              roughness={0.28}
            />
          </mesh>
        ))}
      </HardwareComponent>

      {/* 2. CPU CORE */}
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
        {/* Green PCB Substrate */}
        <mesh castShadow={shadowsEnabled}>
          <boxGeometry args={[0.92, 0.05, 0.92]} />
          <meshStandardMaterial color="#1F5C3F" metalness={0.35} roughness={0.45} />
        </mesh>
        {/* Gold Contact Pads Ring */}
        <mesh position={[0, -0.028, 0]}>
          <boxGeometry args={[0.84, 0.015, 0.84]} />
          <meshStandardMaterial color="#E5B84B" metalness={0.94} roughness={0.2} />
        </mesh>
        {/* Lower Beveled Carrier */}
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[0.76, 0.04, 0.76]} />
          <meshStandardMaterial color="#A8B4C2" metalness={0.9} roughness={0.24} />
        </mesh>
        {/* Brushed Silver Integrated Heat Spreader (IHS) */}
        <mesh position={[0, 0.08, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.64, 0.055, 0.64]} />
          <meshStandardMaterial
            map={cpuTexture}
            color="#E2E8F0"
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>
      </HardwareComponent>

      {/* 3. GPU MODULE (Detailed Shroud, Heatsink Fins, Copper Pipes, 2 Bladed Fans, Gold PCIe, I/O Bracket) */}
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
        {/* Visible Green/Graphite PCB */}
        <mesh position={[0, -0.09, 0]}>
          <boxGeometry args={[1.52, 0.03, 0.68]} />
          <meshStandardMaterial color="#1D4435" metalness={0.35} roughness={0.48} />
        </mesh>
        {/* Gold PCIe x16 Edge Connector */}
        <mesh position={[-0.12, -0.125, -0.26]}>
          <boxGeometry args={[0.82, 0.04, 0.04]} />
          <meshStandardMaterial color="#E5B84B" metalness={0.94} roughness={0.18} />
        </mesh>
        {/* Metallic Heatsink Fin Core */}
        <mesh position={[0, -0.02, 0]}>
          <boxGeometry args={[1.44, 0.11, 0.62]} />
          <meshStandardMaterial color="#C8D2DE" metalness={0.9} roughness={0.26} />
        </mesh>
        {/* Copper Heatpipes */}
        {[-0.16, 0.16].map((z, idx) => (
          <mesh
            key={idx}
            position={[0, -0.01, z]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.024, 0.024, 1.48, 12]} />
            <meshStandardMaterial color="#D97745" metalness={0.92} roughness={0.2} />
          </mesh>
        ))}
        {/* Graphite Shroud */}
        <mesh position={[0, 0.075, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[1.54, 0.12, 0.7]} />
          <meshStandardMaterial color="#2D3644" metalness={0.72} roughness={0.32} />
        </mesh>
        {/* Brushed Silver Top Accent Frame */}
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[1.48, 0.02, 0.64]} />
          <meshStandardMaterial color="#D4DCE6" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Two Multi-Blade Axial Cooling Fans */}
        <AxialFan
          fanRef={gpuFan1Ref}
          position={[-0.38, 0.155, 0]}
          radius={0.24}
        />
        <AxialFan
          fanRef={gpuFan2Ref}
          position={[0.38, 0.155, 0]}
          radius={0.24}
        />
        {/* Rear Steel Mounting Bracket & Display Ports */}
        <mesh position={[-0.79, -0.02, 0]}>
          <boxGeometry args={[0.04, 0.3, 0.72]} />
          <meshStandardMaterial color="#D8DFE8" metalness={0.92} roughness={0.22} />
        </mesh>
        {[-0.18, 0, 0.18].map((z, idx) => (
          <mesh key={idx} position={[-0.82, 0.02, z]}>
            <boxGeometry args={[0.03, 0.045, 0.1]} />
            <meshStandardMaterial color="#1A2029" metalness={0.6} roughness={0.4} />
          </mesh>
        ))}
        {/* RGB Side Accent & Fan Housing Rings */}
        <mesh position={[0, 0.08, 0.355]}>
          <boxGeometry args={[0.92, 0.024, 0.014]} />
          <meshStandardMaterial
            ref={(el) => {
              if (el) rgbMatsRef.current[1] = el;
            }}
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={1.4}
          />
        </mesh>
        {[-0.38, 0.38].map((x, idx) => (
          <mesh
            key={idx}
            position={[x, 0.155, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <torusGeometry args={[0.255, 0.01, 8, 28]} />
            <meshStandardMaterial
              ref={(el) => {
                if (el) rgbMatsRef.current[2 + idx] = el;
              }}
              color="#00D9FF"
              emissive="#00D9FF"
              emissiveIntensity={1.3}
            />
          </mesh>
        ))}
      </HardwareComponent>

      {/* 4. NVMe M.2 SSD */}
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
        {/* Detailed M.2 PCB */}
        <mesh castShadow={shadowsEnabled}>
          <boxGeometry args={[0.96, 0.035, 0.32]} />
          <meshStandardMaterial
            map={ssdTexture}
            color="#1A3B47"
            metalness={0.35}
            roughness={0.48}
          />
        </mesh>
        {/* Gold M-Key Connector */}
        <mesh position={[-0.49, 0, 0]}>
          <boxGeometry args={[0.08, 0.032, 0.28]} />
          <meshStandardMaterial color="#E5B84B" metalness={0.94} roughness={0.18} />
        </mesh>
        {/* Controller IC */}
        <mesh position={[-0.24, 0.032, 0]}>
          <boxGeometry args={[0.16, 0.03, 0.18]} />
          <meshStandardMaterial color="#D2DAE4" metalness={0.88} roughness={0.24} />
        </mesh>
        {/* 2 NAND Flash Memory Chips */}
        {[0.04, 0.28].map((x, idx) => (
          <mesh key={idx} position={[x, 0.032, 0]}>
            <boxGeometry args={[0.19, 0.032, 0.23]} />
            <meshStandardMaterial color="#232933" metalness={0.25} roughness={0.62} />
          </mesh>
        ))}
        {/* Subtle RGB SSD Heatsink Accent */}
        <mesh position={[0.04, 0.045, 0.125]}>
          <boxGeometry args={[0.56, 0.015, 0.015]} />
          <meshStandardMaterial
            ref={(el) => {
              if (el) rgbMatsRef.current[4] = el;
            }}
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={1.3}
          />
        </mesh>
      </HardwareComponent>

      {/* 5. RAM MODULES (Twin Sticks with PCB, DRAM Chips, Gold Fingers & Heatspreaders) */}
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
        {[-0.1, 0.1].map((xOffset, stickIdx) => (
          <group key={stickIdx} position={[xOffset, 0, 0]}>
            {/* Visible Green PCB */}
            <mesh castShadow={shadowsEnabled}>
              <boxGeometry args={[0.032, 0.34, 1.18]} />
              <meshStandardMaterial color="#1B4D38" metalness={0.32} roughness={0.5} />
            </mesh>
            {/* Gold Edge Contacts */}
            <InstancedPinRow
              positions={ramFingers}
              size={[0.036, 0.045, 0.055]}
            />
            {/* Individual DRAM IC Chips */}
            {[-0.38, -0.13, 0.13, 0.38].map((z, chipIdx) => (
              <mesh key={chipIdx} position={[0, -0.06, z]}>
                <boxGeometry args={[0.05, 0.11, 0.16]} />
                <meshStandardMaterial color="#1E242C" metalness={0.2} roughness={0.65} />
              </mesh>
            ))}
            {/* Sculpted Brushed Silver & Graphite Heatspreaders */}
            <mesh position={[0, 0.06, 0]}>
              <boxGeometry args={[0.068, 0.22, 1.2]} />
              <meshStandardMaterial color="#CFD8E3" metalness={0.9} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0.06, 0]}>
              <boxGeometry args={[0.074, 0.1, 0.85]} />
              <meshStandardMaterial color="#323B48" metalness={0.78} roughness={0.3} />
            </mesh>
            {/* Animated RGB Diffuser Bar */}
            <mesh position={[0, 0.185, 0]}>
              <boxGeometry args={[0.046, 0.028, 1.16]} />
              <meshStandardMaterial
                ref={(el) => {
                  if (el) rgbMatsRef.current[5 + stickIdx] = el;
                }}
                color="#00D9FF"
                emissive="#00D9FF"
                emissiveIntensity={1.4}
              />
            </mesh>
          </group>
        ))}
      </HardwareComponent>

      {/* 6. MICROCONTROLLER (ESP32-Style Development Board) */}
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
        {/* Teal/Blue Dev Board PCB */}
        <mesh castShadow={shadowsEnabled}>
          <boxGeometry args={[0.56, 0.04, 0.96]} />
          <meshStandardMaterial
            map={espTexture}
            color="#154759"
            metalness={0.35}
            roughness={0.48}
          />
        </mesh>
        {/* Metallic RF Shield Can */}
        <mesh position={[0, 0.055, -0.16]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.34, 0.065, 0.34]} />
          <meshStandardMaterial color="#DCE3EC" metalness={0.94} roughness={0.18} />
        </mesh>
        {/* PCB Meander Antenna Trace */}
        <mesh position={[0, 0.024, -0.4]}>
          <boxGeometry args={[0.26, 0.01, 0.08]} />
          <meshStandardMaterial color="#E5B84B" metalness={0.9} roughness={0.22} />
        </mesh>
        {/* Dual-Row Gold GPIO Header Pins */}
        <InstancedPinRow
          positions={espPins}
          size={[0.028, 0.12, 0.028]}
        />
        {/* Voltage Regulator & USB-UART Chips */}
        <mesh position={[-0.1, 0.032, 0.16]}>
          <boxGeometry args={[0.1, 0.025, 0.1]} />
          <meshStandardMaterial color="#1F2630" roughness={0.6} />
        </mesh>
        <mesh position={[0.11, 0.032, 0.16]}>
          <boxGeometry args={[0.08, 0.025, 0.12]} />
          <meshStandardMaterial color="#1F2630" roughness={0.6} />
        </mesh>
        {/* USB-C Connector */}
        <mesh position={[0, 0.04, 0.45]}>
          <boxGeometry args={[0.16, 0.045, 0.11]} />
          <meshStandardMaterial color="#D8DFE8" metalness={0.94} roughness={0.18} />
        </mesh>
        {/* Status LED */}
        <mesh position={[0.16, 0.032, 0.34]}>
          <boxGeometry args={[0.04, 0.02, 0.04]} />
          <meshStandardMaterial
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={1.8}
          />
        </mesh>
      </HardwareComponent>

      {/* 7. NETWORK MODULE (Visible Teal PCB, Controller IC, Metallic Shield & Dual Gold SMA) */}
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
        {/* Teal-Green Network PCB */}
        <mesh castShadow={shadowsEnabled}>
          <boxGeometry args={[0.72, 0.045, 0.54]} />
          <meshStandardMaterial color="#1B4D48" metalness={0.35} roughness={0.45} />
        </mesh>
        {/* Gold Edge Contacts */}
        <mesh position={[0, 0, 0.28]}>
          <boxGeometry args={[0.42, 0.035, 0.05]} />
          <meshStandardMaterial color="#E5B84B" metalness={0.94} roughness={0.18} />
        </mesh>
        {/* Brushed Silver RF / Ethernet Shield */}
        <mesh position={[-0.14, 0.06, -0.04]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.3, 0.08, 0.32]} />
          <meshStandardMaterial color="#D4DCE6" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Network Controller IC */}
        <mesh position={[0.18, 0.04, 0.04]}>
          <boxGeometry args={[0.18, 0.035, 0.18]} />
          <meshStandardMaterial color="#232A34" metalness={0.3} roughness={0.55} />
        </mesh>
        {/* Dual Gold SMA Antenna Connectors */}
        {[-0.18, 0.18].map((x, idx) => (
          <mesh
            key={idx}
            position={[x, 0.055, -0.29]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.038, 0.038, 0.12, 14]} />
            <meshStandardMaterial color="#E5B84B" metalness={0.95} roughness={0.18} />
          </mesh>
        ))}
      </HardwareComponent>

      {/* 8. COOLING & DEVELOPER TERMINAL (Stacked Fins, Copper Heatpipes, Multi-Blade Fan) */}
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
        {/* Copper Cold Plate Base */}
        <mesh position={[0, -0.11, 0]}>
          <boxGeometry args={[0.64, 0.04, 0.64]} />
          <meshStandardMaterial color="#D97745" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Layered Aluminum Heatsink Fins */}
        <instancedMesh
          ref={coolingFinsRef}
          args={[undefined, undefined, 8]}
          castShadow={shadowsEnabled}
        >
          <boxGeometry args={[0.88, 0.012, 0.88]} />
          <meshStandardMaterial color="#D2DAE4" metalness={0.92} roughness={0.22} />
        </instancedMesh>
        {/* Dual Copper Heatpipes */}
        {[-0.22, 0.22].map((x, idx) => (
          <mesh key={idx} position={[x, 0.04, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.34, 14]} />
            <meshStandardMaterial color="#D97745" metalness={0.92} roughness={0.2} />
          </mesh>
        ))}
        {/* Graphite Shroud Rim */}
        <mesh position={[0, 0.17, 0]}>
          <boxGeometry args={[0.92, 0.05, 0.92]} />
          <meshStandardMaterial color="#2D3644" metalness={0.75} roughness={0.32} />
        </mesh>
        {/* RGB Cooling Block Ring & Fan Housing Accent */}
        <mesh position={[0, 0.195, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.41, 0.016, 10, 32]} />
          <meshStandardMaterial
            ref={(el) => {
              if (el) rgbMatsRef.current[7] = el;
            }}
            color="#00D9FF"
            emissive="#00D9FF"
            emissiveIntensity={1.4}
          />
        </mesh>
        {/* Multi-Blade Cooling Fan */}
        <AxialFan
          fanRef={coolingFanRef}
          position={[0, 0.21, 0]}
          radius={0.38}
          bladeCount={7}
          bladeColor="#00D9FF"
          hubColor="#E2E8F0"
        />
      </HardwareComponent>
    </group>
  );
}
