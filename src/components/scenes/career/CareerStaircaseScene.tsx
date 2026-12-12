"use client";

import { CAREER_MILESTONES, type CareerMilestoneId } from "@/data/portfolio";
import { CareerCameraController } from "./CareerCameraController";
import { CareerTower } from "./CareerTower";
import { ReflectiveEnvironment } from "./ReflectiveEnvironment";
import { StaircaseConnector } from "./StaircaseConnector";

interface CareerStaircaseSceneProps {
  revealProgress: number;
  selectedId: CareerMilestoneId | null;
  reducedMotion: boolean;
  isMobile: boolean;
  shadowsEnabled: boolean;
  onSelect: (id: CareerMilestoneId) => void;
}

function stage(progress: number, start: number, end: number): number {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  const t = (progress - start) / (end - start);
  return 1 - Math.pow(1 - t, 3);
}

export function CareerStaircaseScene({
  revealProgress,
  selectedId,
  reducedMotion,
  isMobile,
  shadowsEnabled,
  onSelect,
}: CareerStaircaseSceneProps) {
  const floorOpacity = stage(revealProgress, 0.0, 0.22);
  const logoProgress = stage(revealProgress, 0.56, 0.82);
  const lightProgress = stage(revealProgress, 0.65, 0.9);
  const stripProgress = stage(revealProgress, 0.72, 0.95);
  const textProgress = stage(revealProgress, 0.78, 1.0);

  return (
    <>
      <CareerCameraController
        selectedId={selectedId}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />

      <ReflectiveEnvironment
        floorOpacity={floorOpacity}
        isMobile={isMobile}
        shadowsEnabled={shadowsEnabled}
      />

      {/* Ascending Architectural Towers */}
      {CAREER_MILESTONES.map((milestone, idx) => {
        const towerStart = 0.12 + idx * 0.06;
        const towerEnd = towerStart + 0.34;
        const riseProgress = stage(revealProgress, towerStart, towerEnd);

        return (
          <CareerTower
            key={milestone.id}
            milestone={milestone}
            riseProgress={riseProgress}
            logoProgress={logoProgress}
            lightProgress={lightProgress}
            stripProgress={stripProgress}
            textProgress={textProgress}
            isSelected={selectedId === milestone.id}
            isDimmed={selectedId !== null && selectedId !== milestone.id}
            reducedMotion={reducedMotion}
            shadowsEnabled={shadowsEnabled}
            onSelect={() => onSelect(milestone.id)}
          />
        );
      })}

      {/* Connecting Staircases between adjacent towers */}
      {CAREER_MILESTONES.slice(0, -1).map((milestone, idx) => {
        const next = CAREER_MILESTONES[idx + 1];
        const stairStart = 0.38 + idx * 0.07;
        const stairEnd = stairStart + 0.3;
        const stairsProgress = stage(revealProgress, stairStart, stairEnd);

        return (
          <StaircaseConnector
            key={`${milestone.id}-${next.id}`}
            fromX={milestone.positionX}
            fromHeight={milestone.height}
            toX={next.positionX}
            toHeight={next.height}
            stairsProgress={stairsProgress}
            shadowsEnabled={shadowsEnabled}
          />
        );
      })}
    </>
  );
}
