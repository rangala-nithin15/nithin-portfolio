"use client";

import { useState } from "react";
import { Html } from "@react-three/drei";
import { CONTACT_CHANNELS, type ContactChannelId } from "@/data/portfolio";

interface ControlTerminalProps {
  revealScale: number;
  selectedId: ContactChannelId | null;
  shadowsEnabled: boolean;
  onSelect: (id: ContactChannelId) => void;
}

export function ControlTerminal({
  revealScale,
  selectedId,
  shadowsEnabled,
  onSelect,
}: ControlTerminalProps) {
  const [hoveredId, setHoveredId] = useState<ContactChannelId | null>(null);

  if (revealScale <= 0.01) return null;

  return (
    <group scale={revealScale}>
      {/* Server Racks with Ventilation Details */}
      {[-2.35, 2.35].map((x, idx) => (
        <group key={idx} position={[x, 0.72, -0.95]}>
          <mesh castShadow={shadowsEnabled} receiveShadow={shadowsEnabled}>
            <boxGeometry args={[0.85, 1.3, 0.72]} />
            <meshStandardMaterial color="#181F29" metalness={0.68} roughness={0.38} />
          </mesh>
          {/* Ventilation Louvers & Status Strips */}
          {[-0.35, -0.1, 0.15, 0.4].map((y, sIdx) => (
            <mesh key={sIdx} position={[0, y, 0.37]}>
              <boxGeometry args={[0.64, 0.06, 0.02]} />
              <meshStandardMaterial
                color={sIdx === 3 ? "#00D9FF" : "#2D3748"}
                emissive={sIdx === 3 ? "#00D9FF" : "#000000"}
                emissiveIntensity={sIdx === 3 ? 1.1 : 0}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Routed Circuit Pathways from Dish to Terminal Nodes */}
      {CONTACT_CHANNELS.map((channel) => {
        const isSelected = selectedId === channel.id;
        const isHovered = hoveredId === channel.id;
        const active = isSelected || isHovered;

        return (
          <group key={channel.id}>
            {/* Glowing Floor Conduit */}
            <mesh position={[channel.positionX * 0.5, 0.145, 0.55]}>
              <boxGeometry args={[0.04, 0.02, 1.9]} />
              <meshStandardMaterial
                color={channel.accentColor}
                emissive={channel.accentColor}
                emissiveIntensity={active ? 1.8 : 0.45}
              />
            </mesh>

            {/* Channel Communication Terminal */}
            <group
              position={[channel.positionX, 0.42, 1.55]}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(channel.id);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredId(channel.id);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHoveredId(null);
                document.body.style.cursor = "auto";
              }}
            >
              <mesh castShadow={shadowsEnabled}>
                <boxGeometry args={[0.78, 0.56, 0.48]} />
                <meshStandardMaterial
                  color={active ? "#202A38" : "#131821"}
                  metalness={0.72}
                  roughness={0.32}
                />
              </mesh>
              {/* Angled Terminal Screen */}
              <mesh position={[0, 0.1, 0.25]} rotation={[-0.22, 0, 0]}>
                <planeGeometry args={[0.64, 0.34]} />
                <meshStandardMaterial
                  color="#071824"
                  emissive={channel.accentColor}
                  emissiveIntensity={active ? 1.2 : 0.45}
                />
              </mesh>
              {/* Status LED */}
              <mesh position={[0.26, 0.29, 0.16]}>
                <sphereGeometry args={[0.032, 10, 10]} />
                <meshStandardMaterial
                  color={channel.accentColor}
                  emissive={channel.accentColor}
                  emissiveIntensity={active ? 2.2 : 1.0}
                />
              </mesh>

              <Html position={[0, 0.5, 0]} center style={{ pointerEvents: "none" }}>
                <div
                  className={`whitespace-nowrap rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    isSelected
                      ? "border-[#00D9FF] bg-[#050608]/95 text-[#00D9FF]"
                      : "border-[#C0C7D1]/25 bg-[#050608]/90 text-[#F5F5F5]"
                  }`}
                >
                  {channel.label}
                </div>
              </Html>
            </group>
          </group>
        );
      })}
    </group>
  );
}
