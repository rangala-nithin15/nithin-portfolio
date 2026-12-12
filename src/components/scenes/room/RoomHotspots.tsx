"use client";

import { useState } from "react";
import { Html } from "@react-three/drei";
import type { RoomHotspot, RoomHotspotId } from "@/data/portfolio";

interface RoomHotspotsProps {
  hotspots: RoomHotspot[];
  selectedId: RoomHotspotId | null;
  visible: boolean;
  onSelect: (id: RoomHotspotId) => void;
}

export function RoomHotspots({
  hotspots,
  selectedId,
  visible,
  onSelect,
}: RoomHotspotsProps) {
  const [hoveredId, setHoveredId] = useState<RoomHotspotId | null>(null);

  if (!visible) return null;

  return (
    <group>
      {hotspots.map((hotspot) => {
        const isSelected = selectedId === hotspot.id;
        const isHovered = hoveredId === hotspot.id;

        return (
          <group key={hotspot.id} position={hotspot.position}>
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                onSelect(hotspot.id);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredId(hotspot.id);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHoveredId(null);
                document.body.style.cursor = "auto";
              }}
            >
              <octahedronGeometry args={[isSelected || isHovered ? 0.095 : 0.075, 0]} />
              <meshStandardMaterial
                color={isSelected ? "#00D9FF" : "#F5F5F5"}
                emissive="#00D9FF"
                emissiveIntensity={isSelected ? 2.2 : isHovered ? 1.5 : 0.7}
                metalness={0.4}
                roughness={0.2}
              />
            </mesh>

            {/* Subtle Ring */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]}>
              <ringGeometry args={[0.09, 0.12, 24]} />
              <meshBasicMaterial
                color="#00D9FF"
                transparent
                opacity={isSelected ? 0.9 : isHovered ? 0.65 : 0.25}
              />
            </mesh>

            {(isHovered || isSelected) ? (
              <Html
                position={[0, 0.2, 0]}
                center
                style={{ pointerEvents: "none" }}
              >
                <div className="whitespace-nowrap rounded-sm border border-[#00D9FF]/60 bg-[#050608]/95 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#F5F5F5] shadow-md">
                  {hotspot.label}
                </div>
              </Html>
            ) : null}
          </group>
        );
      })}
    </group>
  );
}
