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
      <color attach="background" args={["#080C14"]} />
      <fog attach="fog" args={["#080C14", 15, 36]} />
      <StudioEnvironment intensity={0.82} />

      {/* Architectural Studio Lighting */}
      <ambientLight intensity={0.42} color="#B8C4D4" />
      <directionalLight
        position={[7, 12, 8]}
        intensity={2.15}
        color="#FFFDF8"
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
      {/* Controlled Rim & Front-Side Fill */}
      <directionalLight
        position={[-8, 6, -6]}
        intensity={1.25}
        color="#DCE8F5"
      />
      <directionalLight
        position={[-4, 4, 8]}
        intensity={0.75}
        color="#93C5FD"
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
              color="#0A0F18"
              metalness={0.68}
              roughness={0.4}
              transparent={floorOpacity < 1}
              opacity={floorOpacity}
            />
          ) : (
            <MeshReflectorMaterial
              blur={[240, 80]}
              resolution={512}
              mixBlur={0.85}
              mixStrength={1.05}
              roughness={0.54}
              depthScale={1.0}
              minDepthThreshold={0.4}
              maxDepthThreshold={1.4}
              color="#0A0F18"
              metalness={0.72}
              mirror={0.42}
            />
          )}
        </mesh>
      ) : null}
    </>
  );
}
