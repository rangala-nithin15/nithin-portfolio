"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

interface StaircaseConnectorProps {
  fromX: number;
  fromHeight: number;
  toX: number;
  toHeight: number;
  stairsProgress: number;
  shadowsEnabled: boolean;
}

const STEP_COUNT = 8;
const TOWER_HALF_WIDTH = 0.95;

export function StaircaseConnector({
  fromX,
  fromHeight,
  toX,
  toHeight,
  stairsProgress,
  shadowsEnabled,
}: StaircaseConnectorProps) {
  const stepsRef = useRef<THREE.InstancedMesh>(null);
  const accentsRef = useRef<THREE.InstancedMesh>(null);

  const stepSpecs = useMemo(() => {
    const startX = fromX + TOWER_HALF_WIDTH;
    const endX = toX - TOWER_HALF_WIDTH;
    const spanX = endX - startX;
    const stepRun = spanX / STEP_COUNT;
    const totalRise = toHeight - fromHeight;
    const stepRise = totalRise / STEP_COUNT;

    return Array.from({ length: STEP_COUNT }, (_, i) => ({
      x: startX + stepRun * (i + 0.5),
      y: fromHeight + stepRise * (i + 0.5),
      run: stepRun * 0.92,
      rise: Math.max(0.08, stepRise * 0.95),
    }));
  }, [fromX, fromHeight, toX, toHeight]);

  useEffect(() => {
    const dummy = new THREE.Object3D();

    if (stepsRef.current) {
      stepSpecs.forEach((step, idx) => {
        const threshold = idx / STEP_COUNT;
        const localProgress = Math.max(
          0,
          Math.min(1, (stairsProgress - threshold * 0.7) / 0.3)
        );

        dummy.position.set(step.x, step.y - (1 - localProgress) * 0.25, 0);
        dummy.scale.set(
          step.run,
          step.rise * Math.max(0.001, localProgress),
          localProgress > 0.01 ? 1.15 : 0.001
        );
        dummy.updateMatrix();
        stepsRef.current?.setMatrixAt(idx, dummy.matrix);
      });
      stepsRef.current.instanceMatrix.needsUpdate = true;
    }

    if (accentsRef.current) {
      stepSpecs.forEach((step, idx) => {
        const threshold = idx / STEP_COUNT;
        const localProgress = Math.max(
          0,
          Math.min(1, (stairsProgress - threshold * 0.7) / 0.3)
        );

        dummy.position.set(
          step.x,
          step.y + step.rise * 0.48 - (1 - localProgress) * 0.25,
          0.58
        );
        dummy.scale.set(
          step.run * 0.92,
          0.015 * Math.max(0.001, localProgress),
          0.02
        );
        dummy.updateMatrix();
        accentsRef.current?.setMatrixAt(idx, dummy.matrix);
      });
      accentsRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [stepSpecs, stairsProgress]);

  return (
    <group>
      <instancedMesh
        ref={stepsRef}
        args={[undefined, undefined, STEP_COUNT]}
        castShadow={shadowsEnabled}
        receiveShadow={shadowsEnabled}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#B8D5E8"
          metalness={0.28}
          roughness={0.3}
        />
      </instancedMesh>

      <instancedMesh
        ref={accentsRef}
        args={[undefined, undefined, STEP_COUNT]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color="#00D9FF" transparent opacity={0.75} />
      </instancedMesh>
    </group>
  );
}
