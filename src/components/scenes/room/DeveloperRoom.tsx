"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ABOUT_HOTSPOTS, type RoomHotspotId } from "@/data/portfolio";
import { DeveloperCharacter } from "./DeveloperCharacter";
import { RoomHotspots } from "./RoomHotspots";

interface DeveloperRoomProps {
  revealProgress: number;
  selectedHotspot: RoomHotspotId | null;
  reducedMotion: boolean;
  isMobile: boolean;
  shadowsEnabled: boolean;
  onSelectHotspot: (id: RoomHotspotId) => void;
}

function stageScale(progress: number, start: number, end: number): number {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  const t = (progress - start) / (end - start);
  return 1 - Math.pow(1 - t, 3);
}

export function DeveloperRoom({
  revealProgress,
  selectedHotspot,
  reducedMotion,
  isMobile,
  shadowsEnabled,
  onSelectHotspot,
}: DeveloperRoomProps) {
  const keysRef = useRef<THREE.InstancedMesh>(null);
  const booksRef = useRef<THREE.InstancedMesh>(null);
  const codeBarsRef = useRef<THREE.InstancedMesh>(null);
  const lampLightRef = useRef<THREE.PointLight>(null);

  const floorScale = stageScale(revealProgress, 0.0, 0.22);
  const wallsScale = stageScale(revealProgress, 0.14, 0.42);
  const deskScale = stageScale(revealProgress, 0.3, 0.62);
  const charScale = stageScale(revealProgress, 0.48, 0.76);
  const screenGlow = stageScale(revealProgress, 0.65, 0.9);
  const lightingLevel = stageScale(revealProgress, 0.75, 1.0);
  const hotspotsVisible = revealProgress >= 0.82;

  // Instanced mechanical keyboard keys (4x12 grid)
  const keyPositions = useMemo(() => {
    const pos: [number, number, number][] = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 12; c++) {
        pos.push([-0.38 + c * 0.042, 0.79, -0.45 + r * 0.042]);
      }
    }
    return pos;
  }, []);

  // Instanced books on bookshelf
  const bookSpecs = useMemo(() => {
    const specs: { x: number; y: number; h: number; color: string }[] = [];
    const colors = ["#00D9FF", "#C0C7D1", "#1E293B", "#334155", "#0EA5E9"];
    for (let i = 0; i < 11; i++) {
      specs.push({
        x: -1.96 + i * 0.072,
        y: 1.56,
        h: 0.24 + ((i * 7) % 5) * 0.025,
        color: colors[i % colors.length],
      });
    }
    return specs;
  }, []);

  // Animated code lines across dual monitors
  const codeLineCount = isMobile ? 10 : 18;
  const codeDummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    if (keysRef.current) {
      keyPositions.forEach(([x, y, z], idx) => {
        dummy.position.set(x, y, z);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        keysRef.current?.setMatrixAt(idx, dummy.matrix);
      });
      keysRef.current.instanceMatrix.needsUpdate = true;
    }

    if (booksRef.current) {
      const color = new THREE.Color();
      bookSpecs.forEach((book, idx) => {
        dummy.position.set(book.x, book.y + book.h / 2, -1.62);
        dummy.scale.set(1, book.h / 0.28, 1);
        dummy.updateMatrix();
        booksRef.current?.setMatrixAt(idx, dummy.matrix);
        booksRef.current?.setColorAt(idx, color.set(book.color));
      });
      booksRef.current.instanceMatrix.needsUpdate = true;
      if (booksRef.current.instanceColor) {
        booksRef.current.instanceColor.needsUpdate = true;
      }
    }
  }, [keyPositions, bookSpecs]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (lampLightRef.current) {
      lampLightRef.current.intensity = lightingLevel * 2.2;
    }

    if (codeBarsRef.current && screenGlow > 0.05) {
      for (let i = 0; i < codeLineCount; i++) {
        const isRightScreen = i >= codeLineCount / 2;
        const localIdx = isRightScreen ? i - codeLineCount / 2 : i;
        const pulse = reducedMotion
          ? 0.8
          : 0.55 + 0.45 * Math.sin(t * 2.4 + i * 0.7);
        const width = 0.18 + ((i * 13) % 5) * 0.07 * pulse;

        codeDummy.position.set(
          isRightScreen ? 0.38 : -0.58,
          1.34 - localIdx * 0.048,
          -1.01
        );
        codeDummy.rotation.set(0, isRightScreen ? -0.18 : 0.14, 0);
        codeDummy.scale.set(width, 1, 1);
        codeDummy.updateMatrix();
        codeBarsRef.current.setMatrixAt(i, codeDummy.matrix);
      }
      codeBarsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* 1. Room Foundation (Isometric Floor Slab) */}
      <group scale={[floorScale, 1, floorScale]}>
        <mesh position={[0, -0.06, 0]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[4.8, 0.12, 4.4]} />
          <meshStandardMaterial
            color="#0B0E14"
            metalness={0.35}
            roughness={0.7}
          />
        </mesh>
        {/* Floor Trim Accent */}
        <mesh position={[0, 0.005, 0]}>
          <boxGeometry args={[4.76, 0.015, 4.36]} />
          <meshStandardMaterial
            color="#111722"
            metalness={0.5}
            roughness={0.55}
          />
        </mesh>
      </group>

      {/* 2. Cutaway Walls, Window & Bookshelf */}
      <group scale={[1, wallsScale, 1]}>
        {/* Back Wall (-Z) */}
        <mesh position={[0, 1.35, -2.14]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[4.8, 2.7, 0.14]} />
          <meshStandardMaterial color="#0D1015" roughness={0.78} metalness={0.2} />
        </mesh>

        {/* Left Wall (-X) */}
        <mesh position={[-2.33, 1.35, 0]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[0.14, 2.7, 4.4]} />
          <meshStandardMaterial color="#10141C" roughness={0.78} metalness={0.2} />
        </mesh>

        {/* Window Frame on Back Wall */}
        <group position={[0.95, 1.65, -2.05]}>
          <mesh>
            <boxGeometry args={[1.55, 1.15, 0.06]} />
            <meshStandardMaterial
              color="#1A222E"
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.38, 0.98]} />
            <meshStandardMaterial
              color="#071824"
              emissive="#00D9FF"
              emissiveIntensity={0.22 * lightingLevel}
            />
          </mesh>
          {/* Window Mullion Bars */}
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[0.04, 1.0, 0.03]} />
            <meshStandardMaterial color="#1A222E" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[1.4, 0.04, 0.03]} />
            <meshStandardMaterial color="#1A222E" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>

        {/* Bookshelf Unit */}
        <group
          position={[-1.6, 0, -1.62]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot("bookshelf");
          }}
        >
          {/* Shelf Frame */}
          <mesh position={[0, 1.05, 0]} castShadow={shadowsEnabled}>
            <boxGeometry args={[1.05, 2.05, 0.36]} />
            <meshStandardMaterial
              color={selectedHotspot === "bookshelf" ? "#162A38" : "#141923"}
              metalness={0.4}
              roughness={0.6}
            />
          </mesh>
          {/* Shelf Planks */}
          {[0.55, 1.02, 1.5].map((y, idx) => (
            <mesh key={idx} position={[0, y, 0.03]}>
              <boxGeometry args={[0.98, 0.04, 0.34]} />
              <meshStandardMaterial color="#C0C7D1" metalness={0.7} roughness={0.35} />
            </mesh>
          ))}
        </group>

        {/* Instanced Books */}
        <instancedMesh
          ref={booksRef}
          args={[undefined, undefined, bookSpecs.length]}
        >
          <boxGeometry args={[0.055, 0.28, 0.2]} />
          <meshStandardMaterial roughness={0.55} metalness={0.2} />
        </instancedMesh>
      </group>

      {/* 3. L-Shaped Workstation, Monitors, Workbench & Laptop */}
      <group scale={deskScale}>
        {/* Main Desk Top */}
        <mesh position={[-0.1, 0.74, -0.78]} castShadow={shadowsEnabled} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[2.55, 0.06, 0.95]} />
          <meshStandardMaterial color="#181E28" metalness={0.5} roughness={0.45} />
        </mesh>
        {/* Right Wing (Electronics Workbench & Laptop) */}
        <mesh position={[1.28, 0.74, -0.05]} castShadow={shadowsEnabled} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[0.95, 0.06, 2.4]} />
          <meshStandardMaterial color="#181E28" metalness={0.5} roughness={0.45} />
        </mesh>

        {/* Desk Drawers & Metallic Legs */}
        <mesh position={[-1.08, 0.37, -0.78]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.52, 0.68, 0.84]} />
          <meshStandardMaterial color="#10151D" metalness={0.45} roughness={0.55} />
        </mesh>
        {[
          [1.65, 0.37, -1.12],
          [1.65, 0.37, 1.02],
          [0.92, 0.37, 1.02],
        ].map(([x, y, z], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <cylinderGeometry args={[0.03, 0.03, 0.72, 10]} />
            <meshStandardMaterial color="#C0C7D1" metalness={0.9} roughness={0.25} />
          </mesh>
        ))}

        {/* Cable Management Channel */}
        <mesh position={[-0.1, 0.58, -1.16]}>
          <boxGeometry args={[1.6, 0.06, 0.08]} />
          <meshStandardMaterial color="#0A0D12" roughness={0.7} />
        </mesh>

        {/* Ergonomic Chair */}
        <group position={[-0.22, 0, 0.14]}>
          <mesh position={[0, 0.06, 0]}>
            <cylinderGeometry args={[0.26, 0.28, 0.05, 16]} />
            <meshStandardMaterial color="#C0C7D1" metalness={0.85} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.36, 12]} />
            <meshStandardMaterial color="#C0C7D1" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.45, 0]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.48, 0.08, 0.46]} />
            <meshStandardMaterial color="#161C26" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.84, 0.21]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.44, 0.68, 0.07]} />
            <meshStandardMaterial color="#161C26" roughness={0.65} />
          </mesh>
        </group>

        {/* Dual Monitors */}
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot("monitors");
          }}
        >
          {/* Stand */}
          <mesh position={[-0.1, 0.96, -1.12]}>
            <cylinderGeometry args={[0.035, 0.05, 0.4, 12]} />
            <meshStandardMaterial color="#C0C7D1" metalness={0.9} roughness={0.22} />
          </mesh>
          {/* Left Monitor */}
          <group position={[-0.58, 1.24, -1.06]} rotation={[0, 0.14, 0]}>
            <mesh castShadow={shadowsEnabled}>
              <boxGeometry args={[0.88, 0.52, 0.04]} />
              <meshStandardMaterial
                color={selectedHotspot === "monitors" ? "#1B2E3B" : "#11161E"}
                metalness={0.75}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[0, 0, 0.025]}>
              <planeGeometry args={[0.82, 0.46]} />
              <meshStandardMaterial
                color="#06121A"
                emissive="#00D9FF"
                emissiveIntensity={0.28 * screenGlow}
              />
            </mesh>
          </group>

          {/* Right Monitor */}
          <group position={[0.38, 1.24, -1.06]} rotation={[0, -0.18, 0]}>
            <mesh castShadow={shadowsEnabled}>
              <boxGeometry args={[0.88, 0.52, 0.04]} />
              <meshStandardMaterial
                color={selectedHotspot === "monitors" ? "#1B2E3B" : "#11161E"}
                metalness={0.75}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[0, 0, 0.025]}>
              <planeGeometry args={[0.82, 0.46]} />
              <meshStandardMaterial
                color="#06121A"
                emissive="#00D9FF"
                emissiveIntensity={0.28 * screenGlow}
              />
            </mesh>
          </group>
        </group>

        {/* Animated Code Lines on Monitors */}
        <instancedMesh
          ref={codeBarsRef}
          args={[undefined, undefined, codeLineCount]}
        >
          <boxGeometry args={[1, 0.022, 0.01]} />
          <meshBasicMaterial color="#00D9FF" />
        </instancedMesh>

        {/* Keyboard & Mouse */}
        <mesh position={[-0.15, 0.775, -0.4]}>
          <boxGeometry args={[0.56, 0.02, 0.2]} />
          <meshStandardMaterial color="#0D1015" metalness={0.7} roughness={0.35} />
        </mesh>
        <instancedMesh
          ref={keysRef}
          args={[undefined, undefined, keyPositions.length]}
        >
          <boxGeometry args={[0.032, 0.014, 0.032]} />
          <meshStandardMaterial color="#C0C7D1" metalness={0.5} roughness={0.4} />
        </instancedMesh>
        <mesh position={[0.26, 0.785, -0.42]}>
          <boxGeometry args={[0.08, 0.03, 0.12]} />
          <meshStandardMaterial color="#C0C7D1" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* Electronics Workbench (ESP32 + Ultrasonic Sensor + Breadboard) */}
        <group
          position={[1.35, 0.78, -0.58]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot("workbench");
          }}
        >
          {/* Anti-static Mat */}
          <mesh>
            <boxGeometry args={[0.66, 0.01, 0.84]} />
            <meshStandardMaterial
              color={selectedHotspot === "workbench" ? "#0B2936" : "#0E1A22"}
              roughness={0.8}
            />
          </mesh>
          {/* Breadboard */}
          <mesh position={[0, 0.02, 0.14]}>
            <boxGeometry args={[0.32, 0.03, 0.18]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.5} />
          </mesh>
          {/* ESP32 Microcontroller Board */}
          <mesh position={[-0.12, 0.02, -0.16]}>
            <boxGeometry args={[0.18, 0.02, 0.28]} />
            <meshStandardMaterial color="#0D1015" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[-0.12, 0.038, -0.22]}>
            <boxGeometry args={[0.11, 0.02, 0.1]} />
            <meshStandardMaterial color="#C0C7D1" metalness={0.92} roughness={0.2} />
          </mesh>
          {/* Ultrasonic Sensor Twin Transducers */}
          <mesh position={[0.14, 0.04, -0.18]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.04, 14]} />
            <meshStandardMaterial color="#C0C7D1" metalness={0.9} roughness={0.22} />
          </mesh>
          <mesh position={[0.23, 0.04, -0.18]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.04, 14]} />
            <meshStandardMaterial color="#C0C7D1" metalness={0.9} roughness={0.22} />
          </mesh>
        </group>

        {/* Secondary Laptop */}
        <group
          position={[1.18, 0.78, 0.56]}
          rotation={[0, -0.45, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot("laptop");
          }}
        >
          <mesh castShadow={shadowsEnabled}>
            <boxGeometry args={[0.44, 0.022, 0.3]} />
            <meshStandardMaterial
              color={selectedHotspot === "laptop" ? "#00D9FF" : "#C0C7D1"}
              metalness={0.88}
              roughness={0.24}
            />
          </mesh>
          <group position={[0, 0.14, -0.14]} rotation={[-0.25, 0, 0]}>
            <mesh>
              <boxGeometry args={[0.44, 0.28, 0.018]} />
              <meshStandardMaterial color="#141922" metalness={0.8} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0, 0.012]}>
              <planeGeometry args={[0.4, 0.24]} />
              <meshStandardMaterial
                color="#071824"
                emissive="#00D9FF"
                emissiveIntensity={0.3 * screenGlow}
              />
            </mesh>
          </group>
        </group>

        {/* Desk Lamp, Mug & Geometric Plant */}
        <group position={[-1.08, 0.78, -0.98]}>
          <mesh>
            <cylinderGeometry args={[0.08, 0.09, 0.03, 14]} />
            <meshStandardMaterial color="#C0C7D1" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.22, 0]} rotation={[0.15, 0, -0.15]}>
            <cylinderGeometry args={[0.018, 0.018, 0.45, 8]} />
            <meshStandardMaterial color="#C0C7D1" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0.08, 0.42, -0.04]} rotation={[0.4, 0, -0.3]}>
            <coneGeometry args={[0.09, 0.14, 14]} />
            <meshStandardMaterial color="#1A222E" metalness={0.7} roughness={0.3} />
          </mesh>
          <pointLight
            ref={lampLightRef}
            position={[0.12, 0.34, 0.02]}
            color="#FFE4C4"
            intensity={0}
            distance={3.5}
            decay={2}
          />
        </group>

        {/* Mug */}
        <mesh position={[0.62, 0.82, -0.42]}>
          <cylinderGeometry args={[0.045, 0.04, 0.09, 14]} />
          <meshStandardMaterial color="#00D9FF" roughness={0.35} />
        </mesh>

        {/* Geometric Desk Plant */}
        <group position={[-1.12, 0.78, -0.45]}>
          <mesh position={[0, 0.06, 0]}>
            <cylinderGeometry args={[0.075, 0.06, 0.12, 12]} />
            <meshStandardMaterial color="#C0C7D1" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.18, 0]}>
            <dodecahedronGeometry args={[0.09, 0]} />
            <meshStandardMaterial color="#1E6B52" roughness={0.65} />
          </mesh>
        </group>
      </group>

      {/* 4. Stylized Developer Character */}
      <DeveloperCharacter
        visibleScale={charScale}
        reducedMotion={reducedMotion}
        isSelected={selectedHotspot === "developer"}
        onSelect={() => onSelectHotspot("developer")}
      />

      {/* 5. Interactive Hotspots */}
      <RoomHotspots
        hotspots={ABOUT_HOTSPOTS}
        selectedId={selectedHotspot}
        visible={hotspotsVisible}
        onSelect={onSelectHotspot}
      />
    </group>
  );
}
