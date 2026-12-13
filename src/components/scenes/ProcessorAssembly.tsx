"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface IntroStageCallbacks {
  onTitleReveal: () => void;
  onActionsReveal: () => void;
  onIntroComplete: () => void;
}

interface ProcessorAssemblyProps {
  introSkipped: boolean;
  reducedMotion: boolean;
  particleCount: number;
  shadowsEnabled: boolean;
  callbacks: IntroStageCallbacks;
}

function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

function rangeProgress(elapsed: number, start: number, end: number): number {
  if (elapsed <= start) return 0;
  if (elapsed >= end) return 1;
  return easeOutCubic((elapsed - start) / (end - start));
}

export function ProcessorAssembly({
  introSkipped,
  reducedMotion,
  particleCount,
  shadowsEnabled,
  callbacks,
}: ProcessorAssemblyProps) {
  const rootRef = useRef<THREE.Group>(null);
  const motherboardRef = useRef<THREE.Group>(null);
  const substrateRef = useRef<THREE.Group>(null);
  const heatspreaderRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const floatingRef = useRef<THREE.Group>(null);

  const ringInnerRef = useRef<THREE.Group>(null);
  const ringMidRef = useRef<THREE.Group>(null);
  const ringOuterRef = useRef<THREE.Group>(null);

  const pinsMeshRef = useRef<THREE.InstancedMesh>(null);
  const capsMeshRef = useRef<THREE.InstancedMesh>(null);
  const inductorsMeshRef = useRef<THREE.InstancedMesh>(null);
  const particlesMeshRef = useRef<THREE.InstancedMesh>(null);

  const coreMaterialRef = useRef<THREE.MeshStandardMaterial>(null);
  const coreInnerMaterialRef = useRef<THREE.MeshStandardMaterial>(null);
  const traceMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([]);

  const elapsedRef = useRef(introSkipped || reducedMotion ? 3.5 : 0);
  const titleFiredRef = useRef(false);
  const actionsFiredRef = useRef(false);
  const completeFiredRef = useRef(false);

  // Sync if user clicks Skip Intro mid-animation
  useEffect(() => {
    if (introSkipped || reducedMotion) {
      elapsedRef.current = 3.5;
      if (!titleFiredRef.current) {
        titleFiredRef.current = true;
        callbacks.onTitleReveal();
      }
      if (!actionsFiredRef.current) {
        actionsFiredRef.current = true;
        callbacks.onActionsReveal();
      }
      if (!completeFiredRef.current) {
        completeFiredRef.current = true;
        callbacks.onIntroComplete();
      }
    }
  }, [introSkipped, reducedMotion, callbacks]);

  // Procedural pin grid coordinates (perimeter LGA/PGA style)
  const pinTransforms = useMemo(() => {
    const coords: [number, number, number][] = [];
    const span = 1.48;
    const step = 0.16;
    for (let x = -span; x <= span + 0.001; x += step) {
      for (let z = -span; z <= span + 0.001; z += step) {
        const isPerimeter =
          Math.abs(x) > 0.85 || Math.abs(z) > 0.85;
        if (isPerimeter) {
          coords.push([x, 0.08, z]);
        }
      }
    }
    return coords;
  }, []);

  // Procedural SMD capacitor positions around the socket
  const capacitorPositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    for (let i = -3; i <= 3; i++) {
      positions.push([i * 0.42, 0.14, -2.05]);
      positions.push([i * 0.42, 0.14, 2.05]);
    }
    for (let i = -2; i <= 2; i++) {
      positions.push([-2.15, 0.14, i * 0.55]);
      positions.push([2.15, 0.14, i * 0.55]);
    }
    return positions;
  }, []);

  // Procedural VRM inductor blocks
  const inductorPositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    for (let i = -2; i <= 2; i++) {
      positions.push([-2.55, 0.18, i * 0.65]);
      positions.push([2.55, 0.18, i * 0.65]);
    }
    return positions;
  }, []);

  // Subtle ambient particle seeds
  const particleSeeds = useMemo(() => {
    const seeds: {
      angle: number;
      radius: number;
      y: number;
      speed: number;
      scale: number;
    }[] = [];
    for (let i = 0; i < particleCount; i++) {
      // Deterministic pseudo-random distribution
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 45.164) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);
      seeds.push({
        angle: r1 * Math.PI * 2,
        radius: 2.2 + r2 * 3.4,
        y: (r3 - 0.5) * 2.4,
        speed: 0.08 + r2 * 0.14,
        scale: 0.014 + r3 * 0.022,
      });
    }
    return seeds;
  }, [particleCount]);

  // Populate static instanced meshes once
  useEffect(() => {
    const dummy = new THREE.Object3D();

    if (pinsMeshRef.current) {
      pinTransforms.forEach(([x, y, z], idx) => {
        dummy.position.set(x, y, z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        pinsMeshRef.current?.setMatrixAt(idx, dummy.matrix);
      });
      pinsMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (capsMeshRef.current) {
      capacitorPositions.forEach(([x, y, z], idx) => {
        dummy.position.set(x, y, z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        capsMeshRef.current?.setMatrixAt(idx, dummy.matrix);
      });
      capsMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (inductorsMeshRef.current) {
      inductorPositions.forEach(([x, y, z], idx) => {
        dummy.position.set(x, y, z);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        inductorsMeshRef.current?.setMatrixAt(idx, dummy.matrix);
      });
      inductorsMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [pinTransforms, capacitorPositions, inductorPositions]);

  // Radial circuit pathways
  const circuitTraces = useMemo(() => {
    const angles = [0, 45, 90, 135, 180, 225, 270, 315];
    return angles.map((deg, idx) => {
      const rad = (deg * Math.PI) / 180;
      const isDiagonal = idx % 2 === 1;
      return {
        rad,
        length: isDiagonal ? 1.55 : 1.75,
        offset: isDiagonal ? 1.15 : 1.25,
      };
    });
  }, []);

  const particleDummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (!introSkipped && !reducedMotion && elapsedRef.current < 3.5) {
      elapsedRef.current += safeDelta;
    }

    const elapsed = elapsedRef.current;

    // Trigger UI reveal milestones cleanly once
    if (elapsed >= 2.0 && !titleFiredRef.current) {
      titleFiredRef.current = true;
      callbacks.onTitleReveal();
    }
    if (elapsed >= 2.35 && !actionsFiredRef.current) {
      actionsFiredRef.current = true;
      callbacks.onActionsReveal();
    }
    if (elapsed >= 2.8 && !completeFiredRef.current) {
      completeFiredRef.current = true;
      callbacks.onIntroComplete();
    }

    // 1-3: Component separation & assembly interpolation
    const assemblyProgress = rangeProgress(elapsed, 0.45, 1.45);
    const invAssembly = 1 - assemblyProgress;

    if (motherboardRef.current) {
      motherboardRef.current.position.y = -0.5 * invAssembly;
    }
    if (substrateRef.current) {
      substrateRef.current.position.y = 0.24 + 0.65 * invAssembly;
    }
    if (heatspreaderRef.current) {
      heatspreaderRef.current.position.y = 0.42 + 1.25 * invAssembly;
    }
    if (coreRef.current) {
      coreRef.current.position.y = 0.48 + 1.8 * invAssembly;
    }

    // 4: Core illumination
    const coreProgress = rangeProgress(elapsed, 1.35, 1.85);
    const corePulse = reducedMotion ? 1 : 0.92 + Math.sin(t * 2.2) * 0.14;
    if (coreMaterialRef.current) {
      coreMaterialRef.current.emissiveIntensity = coreProgress * 2.6 * corePulse;
    }
    if (coreInnerMaterialRef.current) {
      coreInnerMaterialRef.current.emissiveIntensity = coreProgress * 3.8 * corePulse;
    }

    // 5: Circuit pathway illumination wave
    const traceProgress = rangeProgress(elapsed, 1.6, 2.15);
    traceMaterialsRef.current.forEach((mat, idx) => {
      if (!mat) return;
      const wave = reducedMotion
        ? 1
        : 0.55 + 0.45 * Math.sin(t * 2.6 - idx * 0.65);
      mat.emissiveIntensity = traceProgress * 1.45 * wave;
    });

    // 6: Mechanical ring rotation
    const ringSpeedScale = rangeProgress(elapsed, 1.85, 2.4);
    if (!reducedMotion) {
      if (ringInnerRef.current) {
        ringInnerRef.current.rotation.y += safeDelta * 0.28 * ringSpeedScale;
      }
      if (ringMidRef.current) {
        ringMidRef.current.rotation.y -= safeDelta * 0.16 * ringSpeedScale;
        ringMidRef.current.rotation.z = Math.sin(t * 0.4) * 0.04;
      }
      if (ringOuterRef.current) {
        ringOuterRef.current.rotation.y += safeDelta * 0.09 * ringSpeedScale;
        ringOuterRef.current.rotation.x = Math.cos(t * 0.3) * 0.03;
      }

      // Gentle floating assembly & orbiting micro-modules
      if (rootRef.current) {
        rootRef.current.position.y = Math.sin(t * 0.85) * 0.06;
      }
      if (floatingRef.current) {
        floatingRef.current.rotation.y = t * 0.14;
        floatingRef.current.position.y = Math.sin(t * 1.1) * 0.08;
      }

      // Ambient particles
      if (particlesMeshRef.current) {
        for (let i = 0; i < particleSeeds.length; i++) {
          const seed = particleSeeds[i];
          const a = seed.angle + t * seed.speed;
          particleDummy.position.set(
            Math.cos(a) * seed.radius,
            seed.y + Math.sin(t * 0.8 + i) * 0.12,
            Math.sin(a) * seed.radius
          );
          particleDummy.scale.setScalar(seed.scale);
          particleDummy.updateMatrix();
          particlesMeshRef.current.setMatrixAt(i, particleDummy.matrix);
        }
        particlesMeshRef.current.instanceMatrix.needsUpdate = true;
      }
    } else if (particlesMeshRef.current) {
      // Static placement for reduced motion
      for (let i = 0; i < particleSeeds.length; i++) {
        const seed = particleSeeds[i];
        particleDummy.position.set(
          Math.cos(seed.angle) * seed.radius,
          seed.y,
          Math.sin(seed.angle) * seed.radius
        );
        particleDummy.scale.setScalar(seed.scale);
        particleDummy.updateMatrix();
        particlesMeshRef.current.setMatrixAt(i, particleDummy.matrix);
      }
      particlesMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef} rotation={[0.18, -0.35, 0]}>
      {/* 1. Detailed Motherboard Base */}
      <group ref={motherboardRef}>
        {/* Primary PCB Slab */}
        <mesh receiveShadow={shadowsEnabled} castShadow={shadowsEnabled}>
          <boxGeometry args={[6.2, 0.14, 5.2]} />
          <meshStandardMaterial
            color="#0D1015"
            metalness={0.55}
            roughness={0.48}
          />
        </mesh>

        {/* Recessed Socket Frame */}
        <mesh position={[0, 0.1, 0]} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[3.4, 0.08, 3.4]} />
          <meshStandardMaterial
            color="#151A22"
            metalness={0.78}
            roughness={0.32}
          />
        </mesh>

        {/* Metallic Corner Standoffs */}
        {[
          [-2.75, 0.12, -2.25],
          [2.75, 0.12, -2.25],
          [-2.75, 0.12, 2.25],
          [2.75, 0.12, 2.25],
        ].map(([x, y, z], idx) => (
          <mesh key={idx} position={[x, y, z]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.11, 0.13, 0.16, 16]} />
            <meshStandardMaterial
              color="#C0C7D1"
              metalness={0.92}
              roughness={0.22}
            />
          </mesh>
        ))}

        {/* VRM Heatsink Rails */}
        {[-2.55, 2.55].map((x, idx) => (
          <group key={idx} position={[x, 0.25, 0]}>
            <mesh castShadow={shadowsEnabled}>
              <boxGeometry args={[0.36, 0.26, 3.6]} />
              <meshStandardMaterial
                color="#1E242E"
                metalness={0.86}
                roughness={0.28}
              />
            </mesh>
            {[-1.2, -0.6, 0, 0.6, 1.2].map((z, fIdx) => (
              <mesh key={fIdx} position={[0, 0.16, z]}>
                <boxGeometry args={[0.38, 0.08, 0.14]} />
                <meshStandardMaterial
                  color="#C0C7D1"
                  metalness={0.9}
                  roughness={0.25}
                />
              </mesh>
            ))}
          </group>
        ))}

        {/* Instanced SMD Capacitors */}
        <instancedMesh
          ref={capsMeshRef}
          args={[undefined, undefined, capacitorPositions.length]}
          castShadow={shadowsEnabled}
        >
          <cylinderGeometry args={[0.075, 0.075, 0.16, 16]} />
          <meshStandardMaterial
            color="#C0C7D1"
            metalness={0.92}
            roughness={0.2}
          />
        </instancedMesh>

        {/* Instanced VRM Inductors */}
        <instancedMesh
          ref={inductorsMeshRef}
          args={[undefined, undefined, inductorPositions.length]}
          castShadow={shadowsEnabled}
        >
          <boxGeometry args={[0.22, 0.14, 0.22]} />
          <meshStandardMaterial
            color="#1A2029"
            metalness={0.65}
            roughness={0.38}
          />
        </instancedMesh>

        {/* Radial Circuit Pathways */}
        {circuitTraces.map((trace, idx) => (
          <group key={idx} rotation={[0, trace.rad, 0]}>
            <mesh position={[trace.offset, 0.085, 0]}>
              <boxGeometry args={[trace.length, 0.02, 0.045]} />
              <meshStandardMaterial
                ref={(el) => {
                  if (el) traceMaterialsRef.current[idx] = el;
                }}
                color="#0A2A36"
                emissive="#00D9FF"
                emissiveIntensity={0}
                metalness={0.6}
                roughness={0.25}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* 2. Layered Processor Substrate & Metallic Pins */}
      <group ref={substrateRef} position={[0, 0.24, 0]}>
        <mesh castShadow={shadowsEnabled} receiveShadow={shadowsEnabled}>
          <boxGeometry args={[3.1, 0.09, 3.1]} />
          <meshStandardMaterial
            color="#101720"
            metalness={0.72}
            roughness={0.35}
          />
        </mesh>

        {/* Metallic Pin Array */}
        <instancedMesh
          ref={pinsMeshRef}
          args={[undefined, undefined, pinTransforms.length]}
        >
          <cylinderGeometry args={[0.018, 0.018, 0.12, 8]} />
          <meshStandardMaterial
            color="#C0C7D1"
            metalness={0.95}
            roughness={0.18}
          />
        </instancedMesh>
      </group>

      {/* 3. Layered Metallic Heatspreader Frame */}
      <group ref={heatspreaderRef} position={[0, 0.42, 0]}>
        {/* Outer Chamfered Metallic Frame (4 bars forming an aperture) */}
        {[
          { pos: [0, 0, -1.08] as [number, number, number], size: [2.5, 0.16, 0.34] as [number, number, number] },
          { pos: [0, 0, 1.08] as [number, number, number], size: [2.5, 0.16, 0.34] as [number, number, number] },
          { pos: [-1.08, 0, 0] as [number, number, number], size: [0.34, 0.16, 1.82] as [number, number, number] },
          { pos: [1.08, 0, 0] as [number, number, number], size: [0.34, 0.16, 1.82] as [number, number, number] },
        ].map((bar, idx) => (
          <mesh key={idx} position={bar.pos} castShadow={shadowsEnabled}>
            <boxGeometry args={bar.size} />
            <meshStandardMaterial
              color="#C0C7D1"
              metalness={0.92}
              roughness={0.22}
            />
          </mesh>
        ))}

        {/* Inner Dark Interposer Bezel */}
        <mesh position={[0, -0.04, 0]}>
          <boxGeometry args={[1.85, 0.06, 1.85]} />
          <meshStandardMaterial
            color="#0D1015"
            metalness={0.75}
            roughness={0.32}
          />
        </mesh>
      </group>

      {/* 4. Central Illuminated Processing Core */}
      <group ref={coreRef} position={[0, 0.48, 0]}>
        {/* Brushed Silver Die Retention Bezel */}
        <mesh position={[0, -0.02, 0]}>
          <boxGeometry args={[1.32, 0.08, 1.32]} />
          <meshStandardMaterial
            color="#C0C7D1"
            metalness={0.92}
            roughness={0.2}
          />
        </mesh>

        {/* Bright Electric Blue Silicon Die */}
        <mesh castShadow={shadowsEnabled}>
          <boxGeometry args={[1.18, 0.14, 1.18]} />
          <meshStandardMaterial
            ref={coreMaterialRef}
            color="#00A8FF"
            emissive="#00D9FF"
            emissiveIntensity={0}
            metalness={0.42}
            roughness={0.22}
          />
        </mesh>

        {/* Subtle Cyan Halo Ring */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]}>
          <ringGeometry args={[0.56, 0.64, 32]} />
          <meshBasicMaterial color="#00D9FF" transparent opacity={0.55} />
        </mesh>

        {/* Inner Precision Crystal Die */}
        <mesh position={[0, 0.09, 0]}>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            ref={coreInnerMaterialRef}
            color="#B9F5FF"
            emissive="#00D9FF"
            emissiveIntensity={0}
            metalness={0.25}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* 5. Multiple Rotating Mechanical Rings */}
      <group ref={ringInnerRef} position={[0, 0.36, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.1, 0.032, 16, 72]} />
          <meshStandardMaterial
            color="#C0C7D1"
            metalness={0.92}
            roughness={0.2}
          />
        </mesh>
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a, i) => (
          <mesh
            key={i}
            position={[Math.cos(a) * 2.1, 0, Math.sin(a) * 2.1]}
            rotation={[0, -a, 0]}
          >
            <boxGeometry args={[0.14, 0.08, 0.08]} />
            <meshStandardMaterial
              color="#00D9FF"
              emissive="#00D9FF"
              emissiveIntensity={0.8}
              metalness={0.5}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>

      <group ref={ringMidRef} position={[0, 0.36, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.75, 0.025, 16, 84]} />
          <meshStandardMaterial
            color="#8B95A5"
            metalness={0.88}
            roughness={0.28}
          />
        </mesh>
      </group>

      <group ref={ringOuterRef} position={[0, 0.36, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.45, 0.02, 12, 96]} />
          <meshStandardMaterial
            color="#C0C7D1"
            metalness={0.85}
            roughness={0.32}
          />
        </mesh>
      </group>

      {/* 6. Floating Electronic Components */}
      <group ref={floatingRef} position={[0, 0.55, 0]}>
        {[0, 1, 2, 3].map((idx) => {
          const angle = (idx * Math.PI) / 2 + Math.PI / 4;
          const r = 2.45;
          return (
            <group
              key={idx}
              position={[Math.cos(angle) * r, 0.35 + (idx % 2) * 0.25, Math.sin(angle) * r]}
              rotation={[0.2, angle, 0.1]}
            >
              <mesh>
                <boxGeometry args={[0.24, 0.06, 0.16]} />
                <meshStandardMaterial
                  color="#C0C7D1"
                  metalness={0.9}
                  roughness={0.24}
                />
              </mesh>
              <mesh position={[0, 0.04, 0]}>
                <boxGeometry args={[0.08, 0.02, 0.08]} />
                <meshStandardMaterial
                  color="#00D9FF"
                  emissive="#00D9FF"
                  emissiveIntensity={1.2}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* 7. Subtle Animated Particles */}
      <instancedMesh
        ref={particlesMeshRef}
        args={[undefined, undefined, particleSeeds.length]}
      >
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#00D9FF" transparent opacity={0.65} />
      </instancedMesh>
    </group>
  );
}
