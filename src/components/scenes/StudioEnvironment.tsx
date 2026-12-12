"use client";

import { Environment, Lightformer } from "@react-three/drei";

interface StudioEnvironmentProps {
  intensity?: number;
}

export function StudioEnvironment({ intensity = 0.85 }: StudioEnvironmentProps) {
  return (
    <>
      <hemisphereLight
        args={["#D8E2EE", "#141A24", 0.55]}
        position={[0, 10, 0]}
      />
      <Environment resolution={256} frames={1} environmentIntensity={intensity}>
        {/* Overhead Softbox Key */}
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#FFFFFF"
          scale={[10, 6, 1]}
          position={[0, 7, 2]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        {/* Left Cool Silver Fill */}
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#D0DCE8"
          scale={[8, 4, 1]}
          position={[-7, 3, 3]}
          rotation={[0, Math.PI / 2.4, 0]}
        />
        {/* Right Subtle Cyan Rim */}
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#6EE7FF"
          scale={[7, 3.5, 1]}
          position={[7, 3, -3]}
          rotation={[0, -Math.PI / 2.2, 0]}
        />
        {/* Front Low Specular Catchlight */}
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#E5EDF5"
          scale={[8, 2.5, 1]}
          position={[0, 2, 8]}
          rotation={[0, Math.PI, 0]}
        />
      </Environment>
    </>
  );
}
