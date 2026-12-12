"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CAREER_MILESTONES, type CareerMilestoneId } from "@/data/portfolio";

interface CareerCameraControllerProps {
  selectedId: CareerMilestoneId | null;
  reducedMotion: boolean;
  isMobile: boolean;
}

const DESKTOP_CAM = new THREE.Vector3(3.2, 5.0, 12.2);
const DESKTOP_LOOK = new THREE.Vector3(0.15, 2.05, 0);

const MOBILE_CAM = new THREE.Vector3(1.6, 5.4, 15.6);
const MOBILE_LOOK = new THREE.Vector3(0, 2.0, 0);

export function CareerCameraController({
  selectedId,
  reducedMotion,
  isMobile,
}: CareerCameraControllerProps) {
  const currentLookAt = useRef(DESKTOP_LOOK.clone());

  const activeMilestone = useMemo(
    () => CAREER_MILESTONES.find((m) => m.id === selectedId) ?? null,
    [selectedId]
  );

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-3.8 * safeDelta);

    // Subtle scroll-based upward progression when viewing full staircase
    const scrollProgress =
      typeof window !== "undefined"
        ? Math.min(Math.max(window.scrollY / (window.innerHeight * 3), 0), 1)
        : 0;

    let targetPos: THREE.Vector3;
    let targetLook: THREE.Vector3;

    if (activeMilestone) {
      targetPos = new THREE.Vector3(
        activeMilestone.positionX + (isMobile ? 0.8 : 1.45),
        activeMilestone.height * 0.65 + (isMobile ? 1.8 : 1.45),
        isMobile ? 6.2 : 5.1
      );
      targetLook = new THREE.Vector3(
        activeMilestone.positionX,
        activeMilestone.height * 0.62,
        0
      );
    } else {
      const baseCam = isMobile ? MOBILE_CAM : DESKTOP_CAM;
      targetPos = baseCam.clone();
      targetPos.y += scrollProgress * 0.45;
      targetLook = (isMobile ? MOBILE_LOOK : DESKTOP_LOOK).clone();
    }

    // Gentle cursor parallax in overview mode
    const pointerX =
      reducedMotion || activeMilestone ? 0 : state.pointer.x * 0.38;
    const pointerY =
      reducedMotion || activeMilestone ? 0 : state.pointer.y * 0.22;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      targetPos.x + pointerX,
      lerpFactor
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetPos.y + pointerY,
      lerpFactor
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetPos.z,
      lerpFactor
    );

    currentLookAt.current.lerp(targetLook, lerpFactor);
    state.camera.lookAt(currentLookAt.current);
  });

  return null;
}
