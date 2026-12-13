"use client";

import { MeshReflectorMaterial } from "@react-three/drei";
import { StudioEnvironment } from "@/components/scenes/StudioEnvironment";

interface MuseumEnvironmentProps {
  isMobile: boolean;
  shadowsEnabled: boolean;
}

export function MuseumEnvironment({
  isMobile,
  shadowsEnabled,
}: MuseumEnvironmentProps) {
  return (
    <>
      <color attach="background" args={["#050608"]} />
      <fog attach="fog" args={["#050608", 12, 28]} />
      <StudioEnvironment intensity={0.9} />

      <ambientLight intensity={0.32} color="#B8C4D4" />
      <directionalLight
        position={[5, 9, 7]}
        intensity={1.7}
        color="#FFFDF8"
        castShadow={shadowsEnabled}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight
        position={[-6, 5, -4]}
        intensity={0.85}
        color="#00D9FF"
      />

      {/* Charcoal Architectural Back Wall */}
      <mesh position={[0, 2.4, -1.65]} receiveShadow={shadowsEnabled}>
        <boxGeometry args={[16, 4.8, 0.25]} />
        <meshStandardMaterial color="#0D1015" roughness={0.82} metalness={0.2} />
      </mesh>

      {/* Architectural Wall Pilasters */}
      {[-5.4, -2.6, 0, 2.6, 5.4].map((x, idx) => (
        <mesh key={idx} position={[x, 2.4, -1.48]}>
          <boxGeometry args={[0.16, 4.8, 0.14]} />
          <meshStandardMaterial color="#1B212C" metalness={0.55} roughness={0.45} />
        </mesh>
      ))}

      {/* Subtle Ceiling Architectural Beam */}
      <mesh position={[0, 4.65, -0.4]}>
        <boxGeometry args={[16, 0.24, 2.8]} />
        <meshStandardMaterial color="#0B0E13" roughness={0.8} />
      </mesh>

      {/* Polished Black Museum Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow={shadowsEnabled}
      >
        <planeGeometry args={[28, 18]} />
        {isMobile ? (
          <meshStandardMaterial
            color="#07090D"
            metalness={0.72}
            roughness={0.35}
          />
        ) : (
          <MeshReflectorMaterial
            blur={[220, 70]}
            resolution={512}
            mixBlur={0.82}
            mixStrength={1.2}
            roughness={0.48}
            depthScale={1.0}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#07090D"
            metalness={0.78}
            mirror={0.45}
          />
        )}
      </mesh>
    </>
  );
}
