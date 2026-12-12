"use client";

import { MeshReflectorMaterial } from "@react-three/drei";
import { StudioEnvironment } from "@/components/scenes/StudioEnvironment";

interface ReflectiveEnvironmentProps {
  floorOpacity: number;
  isMobile: boolean;
  shadowsEnabled: boolean;
}

export function ReflectiveEnvironment({
  floorOpacity,
  isMobile,
  shadowsEnabled,
}: ReflectiveEnvironmentProps) {
  return (
    <>
      <color attach="background" args={["#050608"]} />
      <fog attach="fog" args={["#050608", 14, 34]} />
      <StudioEnvironment intensity={0.75} />

      {/* Architectural Studio Lighting */}
      <ambientLight intensity={0.32} color="#8B95A5" />
      <directionalLight
        position={[7, 12, 8]}
        intensity={1.75}
        color="#F5F5F5"
        castShadow={shadowsEnabled}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={30}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      {/* Controlled Rim Light */}
      <directionalLight
        position={[-8, 6, -6]}
        intensity={0.85}
        color="#C0C7D1"
      />

      {/* Reflective Exhibition Ground Plane */}
      {floorOpacity > 0.01 ? (
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0, 0]}
          receiveShadow={shadowsEnabled}
        >
          <planeGeometry args={[42, 28]} />
          {isMobile ? (
            <meshStandardMaterial
              color="#07090D"
              metalness={0.72}
              roughness={0.38}
              transparent={floorOpacity < 1}
              opacity={floorOpacity}
            />
          ) : (
            <MeshReflectorMaterial
              blur={[240, 80]}
              resolution={512}
              mixBlur={0.85}
              mixStrength={1.25}
              roughness={0.55}
              depthScale={1.0}
              minDepthThreshold={0.4}
              maxDepthThreshold={1.4}
              color="#080A0E"
              metalness={0.75}
              mirror={0.45}
            />
          )}
        </mesh>
      ) : null}
    </>
  );
}
