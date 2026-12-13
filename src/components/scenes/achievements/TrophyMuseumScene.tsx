"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ACHIEVEMENT_ITEMS, type AchievementId } from "@/data/portfolio";
import { DisplayCabinet } from "./DisplayCabinet";
import { MuseumEnvironment } from "./MuseumEnvironment";

interface TrophyMuseumSceneProps {
  selectedId: AchievementId | null;
  reducedMotion: boolean;
  isMobile: boolean;
  shadowsEnabled: boolean;
  onSelect: (id: AchievementId) => void;
}

const DESKTOP_CAM = new THREE.Vector3(0.4, 2.35, 9.4);
const DESKTOP_LOOK = new THREE.Vector3(0, 1.65, 0);

const MOBILE_CAM = new THREE.Vector3(0, 2.6, 12.6);
const MOBILE_LOOK = new THREE.Vector3(0, 1.65, 0);

export function TrophyMuseumScene({
  selectedId,
  reducedMotion,
  isMobile,
  shadowsEnabled,
  onSelect,
}: TrophyMuseumSceneProps) {
  const currentLookAt = useRef(DESKTOP_LOOK.clone());

  const activeItem = useMemo(
    () => ACHIEVEMENT_ITEMS.find((a) => a.id === selectedId) ?? null,
    [selectedId]
  );

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-4.0 * safeDelta);

    let targetPos: THREE.Vector3;
    let targetLook: THREE.Vector3;

    if (activeItem) {
      targetPos = new THREE.Vector3(
        activeItem.positionX,
        1.9,
        isMobile ? 4.4 : 3.7
      );
      targetLook = new THREE.Vector3(activeItem.positionX, 1.68, 0);
    } else {
      targetPos = (isMobile ? MOBILE_CAM : DESKTOP_CAM).clone();
      targetLook = (isMobile ? MOBILE_LOOK : DESKTOP_LOOK).clone();
    }

    const pointerX =
      reducedMotion || activeItem ? 0 : state.pointer.x * 0.3;
    const pointerY =
      reducedMotion || activeItem ? 0 : state.pointer.y * 0.16;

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

  return (
    <>
      <MuseumEnvironment isMobile={isMobile} shadowsEnabled={shadowsEnabled} />

      {ACHIEVEMENT_ITEMS.map((item) => (
        <DisplayCabinet
          key={item.id}
          achievement={item}
          isSelected={selectedId === item.id}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          shadowsEnabled={shadowsEnabled}
          onSelect={() => onSelect(item.id)}
        />
      ))}
    </>
  );
}
