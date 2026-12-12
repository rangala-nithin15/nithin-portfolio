"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export function createSilkscreenTexture(
  bg: string,
  traceColor: string,
  title: string,
  subtitle?: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle PCB trace grid
    ctx.strokeStyle = traceColor;
    ctx.lineWidth = 2;
    for (let i = 32; i < 512; i += 48) {
      ctx.beginPath();
      ctx.moveTo(i, 24);
      ctx.lineTo(i, 488);
      ctx.stroke();
    }
    for (let j = 48; j < 512; j += 64) {
      ctx.beginPath();
      ctx.moveTo(24, j);
      ctx.lineTo(488, j);
      ctx.stroke();
    }

    // Silkscreen markings
    ctx.fillStyle = "rgba(235, 242, 248, 0.85)";
    ctx.font = "600 28px monospace";
    ctx.fillText(title, 36, 440);
    if (subtitle) {
      ctx.fillStyle = "rgba(192, 199, 209, 0.7)";
      ctx.font = "500 20px monospace";
      ctx.fillText(subtitle, 36, 474);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

interface AxialFanProps {
  fanRef?: React.RefObject<THREE.Group | null>;
  position: [number, number, number];
  radius?: number;
  bladeCount?: number;
  bladeColor?: string;
  hubColor?: string;
}

export function AxialFan({
  fanRef,
  position,
  radius = 0.22,
  bladeCount = 7,
  bladeColor = "#3A4454",
  hubColor = "#D2DAE4",
}: AxialFanProps) {
  const blades = useMemo(
    () =>
      Array.from({ length: bladeCount }, (_, i) => (i * Math.PI * 2) / bladeCount),
    [bladeCount]
  );

  return (
    <group position={position}>
      {/* Shroud Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.016, 10, 28]} />
        <meshStandardMaterial color="#8B95A5" metalness={0.85} roughness={0.28} />
      </mesh>

      {/* Rotating Hub & Blades */}
      <group ref={fanRef}>
        <mesh>
          <cylinderGeometry args={[radius * 0.28, radius * 0.3, 0.035, 16]} />
          <meshStandardMaterial color={hubColor} metalness={0.9} roughness={0.22} />
        </mesh>
        {blades.map((angle, idx) => (
          <group key={idx} rotation={[0, angle, 0]}>
            <mesh
              position={[radius * 0.56, 0, 0]}
              rotation={[0.42, 0, 0]}
            >
              <boxGeometry args={[radius * 0.62, 0.012, radius * 0.24]} />
              <meshStandardMaterial
                color={bladeColor}
                metalness={0.55}
                roughness={0.35}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

interface InstancedPinRowProps {
  positions: [number, number, number][];
  size: [number, number, number];
  color?: string;
}

export function InstancedPinRow({
  positions,
  size,
  color = "#E5B84B",
}: InstancedPinRowProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    if (!meshRef.current) return;
    positions.forEach(([x, y, z], idx) => {
      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      meshRef.current?.setMatrixAt(idx, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [positions]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, positions.length]}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} metalness={0.92} roughness={0.2} />
    </instancedMesh>
  );
}
