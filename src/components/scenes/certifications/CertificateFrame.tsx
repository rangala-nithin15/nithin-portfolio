"use client";

import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import type { CertificationItem } from "@/data/portfolio";

interface CertificateFrameProps {
  cert: CertificationItem;
  isSelected: boolean;
  isMobile: boolean;
  shadowsEnabled: boolean;
  onSelect: () => void;
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function createPlacardTexture(cert: CertificationItem): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 560;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Clean Gallery Matte Card
    ctx.fillStyle = "#E5E7EB";
    ctx.fillRect(0, 0, 768, 560);

    // Inner Recessed Card
    ctx.fillStyle = "#11161F";
    ctx.fillRect(42, 42, 684, 476);

    ctx.strokeStyle = cert.accentColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(56, 56, 656, 448);

    // Issuer Eyebrow
    ctx.fillStyle = cert.accentColor;
    ctx.font = "700 28px monospace";
    ctx.fillText(cert.issuer.toUpperCase(), 90, 120);

    // Certification Title (wrapped cleanly)
    ctx.fillStyle = "#F5F5F5";
    ctx.font = "700 36px system-ui, sans-serif";
    const lines = wrapLines(ctx, cert.title, 588);
    lines.slice(0, 4).forEach((line, idx) => {
      ctx.fillText(line, 90, 190 + idx * 48);
    });

    // Subject Area
    ctx.fillStyle = "#C0C7D1";
    ctx.font = "500 24px system-ui, sans-serif";
    ctx.fillText(cert.subjectArea, 90, 405);

    // Honest Image Availability Notice
    ctx.fillStyle = "#8B95A5";
    ctx.font = "500 20px monospace";
    ctx.fillText("ORIGINAL CERTIFICATE IMAGE NOT HOSTED", 90, 462);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

export function CertificateFrame({
  cert,
  isSelected,
  isMobile,
  shadowsEnabled,
  onSelect,
}: CertificateFrameProps) {
  const [hovered, setHovered] = useState(false);
  const placardTex = useMemo(() => createPlacardTexture(cert), [cert]);

  useEffect(() => {
    return () => {
      placardTex.dispose();
    };
  }, [placardTex]);

  const highlight = isSelected || hovered;

  return (
    <group
      position={[cert.positionX, 2.25, -1.28]}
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
      {/* Beveled Black Metallic Frame */}
      <mesh castShadow={shadowsEnabled} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[2.28, 1.68, 0.1]} />
        <meshStandardMaterial
          color={highlight ? "#222A36" : "#151922"}
          metalness={0.82}
          roughness={0.28}
        />
      </mesh>

      {/* Accent Frame Border Glow when Selected/Hovered */}
      {highlight ? (
        <mesh position={[0, 0, -0.02]}>
          <boxGeometry args={[2.36, 1.76, 0.04]} />
          <meshStandardMaterial
            color={cert.accentColor}
            emissive={cert.accentColor}
            emissiveIntensity={isSelected ? 1.4 : 0.7}
          />
        </mesh>
      ) : null}

      {/* Credential Placard Surface */}
      <mesh position={[0, 0, 0.056]}>
        <planeGeometry args={[2.06, 1.48]} />
        <meshStandardMaterial
          map={placardTex}
          roughness={0.45}
          metalness={0.05}
        />
      </mesh>

      {/* Subtle Glass Surface */}
      {!isMobile ? (
        <mesh position={[0, 0, 0.064]}>
          <planeGeometry args={[2.1, 1.52]} />
          <meshStandardMaterial
            color="#E2F4FF"
            transparent
            opacity={0.07}
            roughness={0.08}
            metalness={0.2}
          />
        </mesh>
      ) : null}

      {/* Small Issuing-Organization Nameplate Below Frame */}
      <mesh position={[0, -1.02, 0.02]}>
        <boxGeometry args={[0.92, 0.16, 0.04]} />
        <meshStandardMaterial
          color={highlight ? cert.accentColor : "#27303F"}
          metalness={0.75}
          roughness={0.3}
        />
      </mesh>

      {/* Individual Overhead Gallery Spotlight */}
      <pointLight
        position={[0, 1.35, 0.95]}
        color={isSelected ? cert.accentColor : "#FFFDF8"}
        intensity={highlight ? 3.2 : 1.9}
        distance={4.2}
        decay={2}
      />
    </group>
  );
}
