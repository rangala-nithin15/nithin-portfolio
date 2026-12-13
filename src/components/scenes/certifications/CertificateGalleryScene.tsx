"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CERTIFICATION_ITEMS, type CertificationId } from "@/data/portfolio";
import { CertificateFrame } from "./CertificateFrame";
import { GalleryEnvironment } from "./GalleryEnvironment";

interface CertificateGallerySceneProps {
  selectedId: CertificationId | null;
  reducedMotion: boolean;
  isMobile: boolean;
  shadowsEnabled: boolean;
  onSelect: (id: CertificationId) => void;
}

const DESKTOP_CAM = new THREE.Vector3(0, 2.05, 8.2);
const DESKTOP_LOOK = new THREE.Vector3(0, 2.05, -1.2);

const MOBILE_CAM = new THREE.Vector3(0, 2.1, 11.8);
const MOBILE_LOOK = new THREE.Vector3(0, 2.05, -1.2);

export function CertificateGalleryScene({
  selectedId,
  reducedMotion,
  isMobile,
  shadowsEnabled,
  onSelect,
}: CertificateGallerySceneProps) {
  const currentLookAt = useRef(DESKTOP_LOOK.clone());

  const activeCert = useMemo(
    () => CERTIFICATION_ITEMS.find((c) => c.id === selectedId) ?? null,
    [selectedId]
  );

  useFrame((state, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-4.0 * safeDelta);

    let targetPos: THREE.Vector3;
    let targetLook: THREE.Vector3;

    if (activeCert) {
      targetPos = new THREE.Vector3(
        activeCert.positionX,
        2.25,
        isMobile ? 2.9 : 2.1
      );
      targetLook = new THREE.Vector3(activeCert.positionX, 2.25, -1.28);
    } else {
      targetPos = (isMobile ? MOBILE_CAM : DESKTOP_CAM).clone();
      targetLook = (isMobile ? MOBILE_LOOK : DESKTOP_LOOK).clone();
    }

    const pointerX =
      reducedMotion || activeCert ? 0 : state.pointer.x * 0.25;
    const pointerY =
      reducedMotion || activeCert ? 0 : state.pointer.y * 0.14;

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
      <GalleryEnvironment shadowsEnabled={shadowsEnabled} />

      {CERTIFICATION_ITEMS.map((cert) => (
        <CertificateFrame
          key={cert.id}
          cert={cert}
          isSelected={selectedId === cert.id}
          isMobile={isMobile}
          shadowsEnabled={shadowsEnabled}
          onSelect={() => onSelect(cert.id)}
        />
      ))}
    </>
  );
}
