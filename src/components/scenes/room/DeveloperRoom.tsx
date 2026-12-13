"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ABOUT_HOTSPOTS, type RoomHotspotId } from "@/data/portfolio";
import { CeilingBulb } from "./CeilingBulb";
import { DeveloperCharacter } from "./DeveloperCharacter";
import { FloorPlant } from "./FloorPlant";
import { RoomHotspots } from "./RoomHotspots";

interface DeveloperRoomProps {
  revealProgress: number;
  selectedHotspot: RoomHotspotId | null;
  roomLightOn: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  shadowsEnabled: boolean;
  onSelectHotspot: (id: RoomHotspotId) => void;
  onToggleRoomLight: () => void;
}

function stageScale(progress: number, start: number, end: number): number {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  const t = (progress - start) / (end - start);
  return 1 - Math.pow(1 - t, 3);
}

function createWoodTexture(baseHex: string, grainRgba: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = grainRgba;
    ctx.lineWidth = 2;
    for (let y = 6; y < 256; y += 12) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(85, y + 3, 170, y - 3, 256, y);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createBlackboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 448;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Matte dark slate blackboard
    ctx.fillStyle = "#182026";
    ctx.fillRect(0, 0, 768, 448);

    // Subtle chalk dust smudge
    ctx.fillStyle = "rgba(244, 239, 230, 0.03)";
    ctx.fillRect(28, 28, 712, 392);

    ctx.fillStyle = "#F4EFE6";
    ctx.font = "700 62px Georgia, 'Times New Roman', serif";
    ctx.fillText("BUILD. BREAK.", 64, 130);
    ctx.fillText("LEARN. REPEAT.", 64, 212);

    ctx.strokeStyle = "rgba(0, 217, 255, 0.45)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(64, 254);
    ctx.lineTo(380, 254);
    ctx.stroke();

    ctx.fillStyle = "#E5DFD3";
    ctx.font = "italic 36px Georgia, 'Times New Roman', serif";
    ctx.fillText("Welcome to my developer space.", 64, 330);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

export function DeveloperRoom({
  revealProgress,
  selectedHotspot,
  roomLightOn,
  reducedMotion,
  isMobile,
  shadowsEnabled,
  onSelectHotspot,
  onToggleRoomLight,
}: DeveloperRoomProps) {
  const keysRef = useRef<THREE.InstancedMesh>(null);
  const booksRef = useRef<THREE.InstancedMesh>(null);
  const codeBarsRef = useRef<THREE.InstancedMesh>(null);
  const lampLightRef = useRef<THREE.PointLight>(null);

  const oakTexture = useMemo(
    () => createWoodTexture("#B89168", "rgba(92, 62, 34, 0.16)"),
    []
  );
  const walnutTexture = useMemo(
    () => createWoodTexture("#9A6D45", "rgba(56, 34, 16, 0.22)"),
    []
  );
  const blackboardTexture = useMemo(() => createBlackboardTexture(), []);

  useEffect(() => {
    return () => {
      oakTexture.dispose();
      walnutTexture.dispose();
      blackboardTexture.dispose();
    };
  }, [oakTexture, walnutTexture, blackboardTexture]);

  const floorScale = stageScale(revealProgress, 0.0, 0.22);
  const wallsScale = stageScale(revealProgress, 0.14, 0.42);
  const deskScale = stageScale(revealProgress, 0.3, 0.62);
  const charScale = stageScale(revealProgress, 0.48, 0.76);
  const screenGlow = stageScale(revealProgress, 0.65, 0.9);
  const lightingLevel = stageScale(revealProgress, 0.75, 1.0);
  const hotspotsVisible = revealProgress >= 0.82;

  const keyPositions = useMemo(() => {
    const pos: [number, number, number][] = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 12; c++) {
        pos.push([-0.38 + c * 0.042, 0.79, -0.45 + r * 0.042]);
      }
    }
    return pos;
  }, []);

  const bookSpecs = useMemo(() => {
    const specs: { x: number; y: number; h: number; color: string }[] = [];
    const colors = ["#0284C7", "#D97706", "#15803D", "#DC2626", "#475569"];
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
      lampLightRef.current.intensity = lightingLevel * (roomLightOn ? 1.2 : 2.2);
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
      {/* 1. Room Foundation (Natural Oak Floor) */}
      <group scale={[floorScale, 1, floorScale]}>
        <mesh position={[0, -0.06, 0]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[4.8, 0.12, 4.4]} />
          <meshStandardMaterial
            map={oakTexture}
            color="#B89168"
            metalness={0.08}
            roughness={0.72}
          />
        </mesh>
      </group>

      {/* 2. Cutaway Walls, Window, Blackboard & Bookshelf */}
      <group scale={[1, wallsScale, 1]}>
        {/* Main Back Wall (Warm Ivory) */}
        <mesh position={[0, 1.35, -2.14]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[4.8, 2.7, 0.14]} />
          <meshStandardMaterial color="#DDD4C0" roughness={0.85} metalness={0.05} />
        </mesh>

        {/* Left Accent Wall (Muted Blue) */}
        <mesh position={[-2.33, 1.35, 0]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[0.14, 2.7, 4.4]} />
          <meshStandardMaterial color="#A5B9C2" roughness={0.85} metalness={0.05} />
        </mesh>

        {/* Wall Blackboard on Left Wall */}
        <group position={[-2.24, 1.72, 0.45]} rotation={[0, Math.PI / 2, 0]}>
          {/* Walnut Frame */}
          <mesh castShadow={shadowsEnabled}>
            <boxGeometry args={[1.95, 1.18, 0.05]} />
            <meshStandardMaterial
              map={walnutTexture}
              color="#8A5E3B"
              roughness={0.68}
            />
          </mesh>
          {/* Chalkboard Surface */}
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[1.8, 1.04]} />
            <meshStandardMaterial
              map={blackboardTexture}
              roughness={0.85}
              metalness={0.05}
            />
          </mesh>
          {/* Chalk Ledge */}
          <mesh position={[0, -0.56, 0.06]}>
            <boxGeometry args={[1.85, 0.04, 0.08]} />
            <meshStandardMaterial color="#8A5E3B" roughness={0.65} />
          </mesh>
        </group>

        {/* Window Frame on Back Wall */}
        <group position={[0.95, 1.65, -2.05]}>
          <mesh>
            <boxGeometry args={[1.55, 1.15, 0.06]} />
            <meshStandardMaterial
              color="#334155"
              metalness={0.4}
              roughness={0.45}
            />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.38, 0.98]} />
            <meshStandardMaterial
              color={roomLightOn ? "#1E3A5F" : "#071824"}
              emissive="#00D9FF"
              emissiveIntensity={0.22 * lightingLevel}
            />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[0.04, 1.0, 0.03]} />
            <meshStandardMaterial color="#334155" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[1.4, 0.04, 0.03]} />
            <meshStandardMaterial color="#334155" roughness={0.45} />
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
          <mesh position={[0, 1.05, 0]} castShadow={shadowsEnabled}>
            <boxGeometry args={[1.05, 2.05, 0.36]} />
            <meshStandardMaterial
              map={walnutTexture}
              color={selectedHotspot === "bookshelf" ? "#B88456" : "#8A5E3B"}
              roughness={0.68}
            />
          </mesh>
          {[0.55, 1.02, 1.5].map((y, idx) => (
            <mesh key={idx} position={[0, y, 0.03]}>
              <boxGeometry args={[0.98, 0.04, 0.34]} />
              <meshStandardMaterial color="#DDD4C0" roughness={0.55} />
            </mesh>
          ))}
        </group>

        {/* Instanced Books */}
        <instancedMesh
          ref={booksRef}
          args={[undefined, undefined, bookSpecs.length]}
        >
          <boxGeometry args={[0.055, 0.28, 0.2]} />
          <meshStandardMaterial roughness={0.55} metalness={0.15} />
        </instancedMesh>
      </group>

      {/* 3. L-Shaped Walnut Workstation, Monitors, Workbench, Laptop & Floor Plant */}
      <group scale={deskScale}>
        {/* Main Desk Top (Walnut) */}
        <mesh
          position={[-0.1, 0.74, -0.78]}
          castShadow={shadowsEnabled}
          receiveShadow={shadowsEnabled}
        >
          <boxGeometry args={[2.55, 0.06, 0.95]} />
          <meshStandardMaterial
            map={walnutTexture}
            color="#9A6D45"
            metalness={0.12}
            roughness={0.58}
          />
        </mesh>
        {/* Right Wing (Walnut) */}
        <mesh
          position={[1.28, 0.74, -0.05]}
          castShadow={shadowsEnabled}
          receiveShadow={shadowsEnabled}
        >
          <boxGeometry args={[0.95, 0.06, 2.4]} />
          <meshStandardMaterial
            map={walnutTexture}
            color="#9A6D45"
            metalness={0.12}
            roughness={0.58}
          />
        </mesh>

        {/* Desk Drawers & Metallic Legs */}
        <mesh position={[-1.08, 0.37, -0.78]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.52, 0.68, 0.84]} />
          <meshStandardMaterial
            map={walnutTexture}
            color="#7E5635"
            roughness={0.65}
          />
        </mesh>
        {[
          [1.65, 0.37, -1.12],
          [1.65, 0.37, 1.02],
          [0.92, 0.37, 1.02],
        ].map(([x, y, z], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <cylinderGeometry args={[0.03, 0.03, 0.72, 10]} />
            <meshStandardMaterial color="#C0C7D1" metalness={0.85} roughness={0.28} />
          </mesh>
        ))}

        {/* Cable Management Channel */}
        <mesh position={[-0.1, 0.58, -1.16]}>
          <boxGeometry args={[1.6, 0.06, 0.08]} />
          <meshStandardMaterial color="#1E242E" roughness={0.7} />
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
            <meshStandardMaterial color="#2D3748" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.84, 0.21]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.44, 0.68, 0.07]} />
            <meshStandardMaterial color="#2D3748" roughness={0.65} />
          </mesh>
        </group>

        {/* Dual Monitors */}
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot("monitors");
          }}
        >
          <mesh position={[-0.1, 0.96, -1.12]}>
            <cylinderGeometry args={[0.035, 0.05, 0.4, 12]} />
            <meshStandardMaterial color="#C0C7D1" metalness={0.9} roughness={0.22} />
          </mesh>
          <group position={[-0.58, 1.24, -1.06]} rotation={[0, 0.14, 0]}>
            <mesh castShadow={shadowsEnabled}>
              <boxGeometry args={[0.88, 0.52, 0.04]} />
              <meshStandardMaterial
                color={selectedHotspot === "monitors" ? "#1B2E3B" : "#18202B"}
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

          <group position={[0.38, 1.24, -1.06]} rotation={[0, -0.18, 0]}>
            <mesh castShadow={shadowsEnabled}>
              <boxGeometry args={[0.88, 0.52, 0.04]} />
              <meshStandardMaterial
                color={selectedHotspot === "monitors" ? "#1B2E3B" : "#18202B"}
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

        {/* Animated Code Lines */}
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
          <meshStandardMaterial color="#1E242E" metalness={0.6} roughness={0.38} />
        </mesh>
        <instancedMesh
          ref={keysRef}
          args={[undefined, undefined, keyPositions.length]}
        >
          <boxGeometry args={[0.032, 0.014, 0.032]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.3} roughness={0.45} />
        </instancedMesh>
        <mesh position={[0.26, 0.785, -0.42]}>
          <boxGeometry args={[0.08, 0.03, 0.12]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.5} roughness={0.35} />
        </mesh>

        {/* Electronics Workbench */}
        <group
          position={[1.35, 0.78, -0.58]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectHotspot("workbench");
          }}
        >
          <mesh>
            <boxGeometry args={[0.66, 0.01, 0.84]} />
            <meshStandardMaterial
              color={selectedHotspot === "workbench" ? "#0B2936" : "#122631"}
              roughness={0.8}
            />
          </mesh>
          <mesh position={[0, 0.02, 0.14]}>
            <boxGeometry args={[0.32, 0.03, 0.18]} />
            <meshStandardMaterial color="#F1F5F9" roughness={0.5} />
          </mesh>
          <mesh position={[-0.12, 0.02, -0.16]}>
            <boxGeometry args={[0.18, 0.02, 0.28]} />
            <meshStandardMaterial color="#0F3B4C" metalness={0.4} roughness={0.4} />
          </mesh>
          <mesh position={[-0.12, 0.038, -0.22]}>
            <boxGeometry args={[0.11, 0.02, 0.1]} />
            <meshStandardMaterial color="#D8DFE8" metalness={0.92} roughness={0.2} />
          </mesh>
          <mesh position={[0.14, 0.04, -0.18]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.04, 14]} />
            <meshStandardMaterial color="#D8DFE8" metalness={0.9} roughness={0.22} />
          </mesh>
          <mesh position={[0.23, 0.04, -0.18]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.04, 14]} />
            <meshStandardMaterial color="#D8DFE8" metalness={0.9} roughness={0.22} />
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
              color={selectedHotspot === "laptop" ? "#00D9FF" : "#D2DAE4"}
              metalness={0.88}
              roughness={0.24}
            />
          </mesh>
          <group position={[0, 0.14, -0.14]} rotation={[-0.25, 0, 0]}>
            <mesh>
              <boxGeometry args={[0.44, 0.28, 0.018]} />
              <meshStandardMaterial color="#18202B" metalness={0.8} roughness={0.3} />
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

        {/* Desk Lamp & Mug */}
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
            <meshStandardMaterial color="#2D3644" metalness={0.65} roughness={0.35} />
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

        <mesh position={[0.62, 0.82, -0.42]}>
          <cylinderGeometry args={[0.045, 0.04, 0.09, 14]} />
          <meshStandardMaterial color="#00D9FF" roughness={0.35} />
        </mesh>

        {/* Detailed Procedural Indoor Floor Plant */}
        <FloorPlant shadowsEnabled={shadowsEnabled} />
      </group>

      {/* 4. Interactive Hanging Ceiling Light Bulb */}
      <CeilingBulb
        lightOn={roomLightOn}
        reducedMotion={reducedMotion}
        shadowsEnabled={shadowsEnabled}
        onToggle={onToggleRoomLight}
      />

      {/* 5. Stylized Developer Character */}
      <DeveloperCharacter
        visibleScale={charScale}
        reducedMotion={reducedMotion}
        isSelected={selectedHotspot === "developer"}
        onSelect={() => onSelectHotspot("developer")}
      />

      {/* 6. Interactive Hotspots */}
      <RoomHotspots
        hotspots={ABOUT_HOTSPOTS}
        selectedId={selectedHotspot}
        visible={hotspotsVisible}
        onSelect={onSelectHotspot}
      />
    </group>
  );
}
