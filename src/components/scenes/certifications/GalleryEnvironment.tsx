"use client";

import { StudioEnvironment } from "@/components/scenes/StudioEnvironment";

interface GalleryEnvironmentProps {
  shadowsEnabled: boolean;
}

export function GalleryEnvironment({
  shadowsEnabled,
}: GalleryEnvironmentProps) {
  return (
    <>
      <color attach="background" args={["#050608"]} />
      <StudioEnvironment intensity={0.85} />

      <ambientLight intensity={0.35} color="#B8C4D4" />
      <directionalLight
        position={[0, 7, 7]}
        intensity={1.65}
        color="#FFFDF8"
        castShadow={shadowsEnabled}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Matte Dark Gallery Feature Wall */}
      <mesh position={[0, 2.2, -1.45]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[12.8, 3.8, 0.22]} />
        <meshStandardMaterial color="#0D1015" roughness={0.88} metalness={0.15} />
      </mesh>

      {/* Perimeter Cove Backlighting Strip */}
      <mesh position={[0, 4.14, -1.52]}>
        <boxGeometry args={[12.9, 0.08, 0.08]} />
        <meshStandardMaterial
          color="#E2E8F0"
          emissive="#E2E8F0"
          emissiveIntensity={0.85}
        />
      </mesh>

      {/* Floating Architectural Display Shelf Below Frames */}
      <mesh
        position={[0, 0.85, -1.1]}
        castShadow={shadowsEnabled}
        receiveShadow={shadowsEnabled}
      >
        <boxGeometry args={[12.2, 0.1, 0.65]} />
        <meshStandardMaterial color="#181E28" metalness={0.45} roughness={0.5} />
      </mesh>

      {/* Gallery Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow={shadowsEnabled}
      >
        <planeGeometry args={[24, 14]} />
        <meshStandardMaterial
          color="#080A0E"
          metalness={0.55}
          roughness={0.48}
        />
      </mesh>
    </>
  );
}
