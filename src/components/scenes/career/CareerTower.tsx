"use client";

import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import type { CareerMilestone } from "@/data/portfolio";
import { FloatingCompanyLogo } from "./FloatingCompanyLogo";

interface CareerTowerProps {
  milestone: CareerMilestone;
  riseProgress: number;
  logoProgress: number;
  lightProgress: number;
  stripProgress: number;
  textProgress: number;
  isSelected: boolean;
  isDimmed: boolean;
  reducedMotion: boolean;
  shadowsEnabled: boolean;
  onSelect: () => void;
}

function createConcreteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#E5E7EB";
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 2400; i++) {
      const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      const y = (Math.sin(i * 78.233) * 43758.5453) % 1;
      const px = Math.abs(x) * 256;
      const py = Math.abs(y) * 256;
      const shade = i % 2 === 0 ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)";
      ctx.fillStyle = shade;
      ctx.fillRect(px, py, 2, 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 2);
  return tex;
}

function createFaceTextTexture(milestone: CareerMilestone): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, 1024, 512);

    // Step Index + Optional Aspiration Tag
    ctx.fillStyle = milestone.accentColor;
    ctx.font = "600 28px monospace";
    const tagText = milestone.isAspiration
      ? `${milestone.stepNumber} // ASPIRATION`
      : `${milestone.stepNumber} // MILESTONE`;
    ctx.fillText(tagText, 64, 96);

    // Bold White Organization Name
    ctx.fillStyle = "#F5F5F5";
    ctx.font = "700 72px system-ui, -apple-system, sans-serif";
    ctx.fillText(milestone.shortName, 64, 195);

    // Smaller Role Label
    ctx.fillStyle = "#C0C7D1";
    ctx.font = "500 38px system-ui, -apple-system, sans-serif";
    ctx.fillText(milestone.role, 64, 265);

    // Smaller Muted Date Label
    ctx.fillStyle = "#8B95A5";
    ctx.font = "500 32px monospace";
    ctx.fillText(milestone.period, 64, 330);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

export function CareerTower({
  milestone,
  riseProgress,
  logoProgress,
  lightProgress,
  stripProgress,
  textProgress,
  isSelected,
  isDimmed,
  reducedMotion,
  shadowsEnabled,
  onSelect,
}: CareerTowerProps) {
  const [hovered, setHovered] = useState(false);

  const concreteTexture = useMemo(() => createConcreteTexture(), []);
  const textTexture = useMemo(() => createFaceTextTexture(milestone), [milestone]);

  useEffect(() => {
    return () => {
      concreteTexture.dispose();
      textTexture.dispose();
    };
  }, [concreteTexture, textTexture]);

  const currentHeight = Math.max(0.02, milestone.height * riseProgress);
  const accentStrength = isSelected ? 2.4 : hovered ? 1.8 : isDimmed ? 0.35 : 1.1;

  return (
    <group position={[milestone.positionX, 0, 0]}>
      {/* Main Architectural Concrete Monolith (Sides & Body) */}
      <mesh
        position={[0, currentHeight / 2, 0]}
        castShadow={shadowsEnabled}
        receiveShadow={shadowsEnabled}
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
        <boxGeometry args={[1.9, currentHeight, 2.2]} />
        <meshStandardMaterial
          map={concreteTexture}
          color={isDimmed ? "#222A35" : hovered || isSelected ? "#3D4B5C" : "#303B48"}
          metalness={0.28}
          roughness={0.72}
        />
      </mesh>

      {/* Distinct Front Architectural Face Panel */}
      {riseProgress > 0.15 ? (
        <mesh position={[0, currentHeight / 2, 1.095]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[1.82, Math.max(0.02, currentHeight - 0.04), 0.03]} />
          <meshStandardMaterial
            map={concreteTexture}
            color={isDimmed ? "#2D3744" : hovered || isSelected ? "#536275" : "#465363"}
            metalness={0.25}
            roughness={0.68}
          />
        </mesh>
      ) : null}

      {/* Beveled Architectural Top Platform Cap */}
      {riseProgress > 0.15 ? (
        <mesh
          position={[0, currentHeight + 0.02, 0]}
          castShadow={shadowsEnabled}
          receiveShadow={shadowsEnabled}
        >
          <boxGeometry args={[1.98, 0.06, 2.28]} />
          <meshStandardMaterial
            color={isSelected ? "#8898AA" : "#718091"}
            metalness={0.55}
            roughness={0.4}
          />
        </mesh>
      ) : null}

      {/* Embedded Illuminated Base Strip */}
      {stripProgress > 0.01 ? (
        <mesh position={[0, 0.09, 1.115]}>
          <boxGeometry args={[1.76 * stripProgress, 0.045, 0.02]} />
          <meshStandardMaterial
            color={milestone.accentColor}
            emissive={milestone.accentColor}
            emissiveIntensity={1.6 * stripProgress * accentStrength}
          />
        </mesh>
      ) : null}

      {/* Front-Face Architectural Typography */}
      {riseProgress > 0.7 && textProgress > 0.01 ? (
        <mesh position={[0, currentHeight - 0.52, 1.12]}>
          <planeGeometry args={[1.78, 0.89]} />
          <meshBasicMaterial
            map={textTexture}
            transparent
            opacity={textProgress * (isDimmed ? 0.55 : 0.98)}
          />
        </mesh>
      ) : null}

      {/* Floating Emblem + Colored Light Pool */}
      <FloatingCompanyLogo
        id={milestone.id}
        accentColor={milestone.accentColor}
        platformY={currentHeight}
        logoProgress={logoProgress}
        lightProgress={lightProgress}
        isSelected={isSelected}
        isHovered={hovered}
        isDimmed={isDimmed}
        reducedMotion={reducedMotion}
        onSelect={onSelect}
        onHoverChange={setHovered}
      />
    </group>
  );
}
