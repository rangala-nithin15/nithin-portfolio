"use client";

import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import type { AchievementItem } from "@/data/portfolio";
import { TrophyModel } from "./TrophyModel";

interface DisplayCabinetProps {
  achievement: AchievementItem;
  isSelected: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  shadowsEnabled: boolean;
  onSelect: () => void;
}

function createNameplateTexture(item: AchievementItem): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#0F131A";
    ctx.fillRect(0, 0, 512, 192);

    ctx.strokeStyle = item.accentColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 176);

    ctx.fillStyle = item.accentColor;
    ctx.font = "700 34px monospace";
    ctx.textAlign = "center";
    ctx.fillText(item.position.toUpperCase(), 256, 68);

    ctx.fillStyle = "#F5F5F5";
    ctx.font = "600 24px system-ui, sans-serif";
    ctx.fillText(item.institution, 256, 118);

    ctx.fillStyle = "#8B95A5";
    ctx.font = "500 18px monospace";
    ctx.fillText(item.event.toUpperCase(), 256, 154);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

export function DisplayCabinet({
  achievement,
  isSelected,
  isMobile,
  reducedMotion,
  shadowsEnabled,
  onSelect,
}: DisplayCabinetProps) {
  const [hovered, setHovered] = useState(false);
  const plaqueTex = useMemo(
    () => createNameplateTexture(achievement),
    [achievement]
  );

  useEffect(() => {
    return () => {
      plaqueTex.dispose();
    };
  }, [plaqueTex]);

  const highlight = isSelected || hovered;

  return (
    <group
      position={[achievement.positionX, 0, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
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
      {/* Lower Charcoal Pedestal */}
      <mesh
        position={[0, 0.55, 0]}
        castShadow={shadowsEnabled}
        receiveShadow={shadowsEnabled}
      >
        <boxGeometry args={[1.65, 1.1, 1.45]} />
        <meshStandardMaterial
          color={highlight ? "#1D2430" : "#131720"}
          metalness={0.4}
          roughness={0.62}
        />
      </mesh>

      {/* Raised Metallic Display Platform */}
      <mesh position={[0, 1.13, 0]}>
        <boxGeometry args={[1.7, 0.06, 1.5]} />
        <meshStandardMaterial
          color="#C0C7D1"
          metalness={0.85}
          roughness={0.28}
        />
      </mesh>

      {/* Engraved Nameplate on Front Pedestal */}
      <mesh position={[0, 0.72, 0.735]}>
        <planeGeometry args={[1.25, 0.46]} />
        <meshBasicMaterial map={plaqueTex} />
      </mesh>

      {/* Beveled Metallic Cabinet Frame Pillars */}
      {[
        [-0.78, 2.08, -0.68],
        [0.78, 2.08, -0.68],
        [-0.78, 2.08, 0.68],
        [0.78, 2.08, 0.68],
      ].map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]}>
          <boxGeometry args={[0.055, 1.85, 0.055]} />
          <meshStandardMaterial
            color={highlight ? "#00D9FF" : "#8B95A5"}
            emissive={highlight ? "#00D9FF" : "#000000"}
            emissiveIntensity={highlight ? 0.6 : 0}
            metalness={0.88}
            roughness={0.24}
          />
        </mesh>
      ))}

      {/* Top Backlit Canopy */}
      <mesh position={[0, 3.04, 0]}>
        <boxGeometry args={[1.7, 0.1, 1.5]} />
        <meshStandardMaterial color="#181D26" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 2.98, 0]}>
        <planeGeometry args={[1.45, 1.25]} />
        <meshStandardMaterial
          color="#F8FAFC"
          emissive="#F8FAFC"
          emissiveIntensity={highlight ? 1.8 : 1.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Overhead Cabinet Spotlight */}
      <pointLight
        position={[0, 2.78, 0.15]}
        color={isSelected ? achievement.accentColor : "#FFFDF8"}
        intensity={highlight ? 3.2 : 2.1}
        distance={3.8}
        decay={2}
      />

      {/* Transparent Glass Panels (Simplified on Mobile) */}
      {!isMobile ? (
        <mesh position={[0, 2.08, 0]}>
          <boxGeometry args={[1.54, 1.82, 1.34]} />
          <meshStandardMaterial
            color="#E2F4FF"
            transparent
            opacity={0.1}
            roughness={0.12}
            metalness={0.2}
            depthWrite={false}
          />
        </mesh>
      ) : null}

      {/* Procedural Trophy Inside Cabinet */}
      <group position={[0, 1.16, 0]}>
        <TrophyModel
          type={achievement.trophyType}
          isSelected={isSelected}
          reducedMotion={reducedMotion}
          shadowsEnabled={shadowsEnabled}
        />
      </group>
    </group>
  );
}
