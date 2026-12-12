"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCcw } from "lucide-react";
import { PROJECT_WORLDS, type ProjectWorldId } from "@/data/portfolio";
import { useInViewport } from "@/hooks/useInViewport";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  DEFAULT_OBSTACLES,
  EXTRA_OBSTACLE_SLOTS,
  type NavigationSimState,
} from "@/components/scenes/projects/navigation/types";
import {
  DEMO_HAZARD_CATEGORIES,
  REPORT_LOCATIONS,
  type DemoHazardCategory,
  type DemoHazardReport,
  type ReportLocationId,
} from "@/components/scenes/projects/ocean/types";
import type {
  SmartHomeChannel,
  SmartHomeState,
} from "@/components/scenes/projects/smarthome/types";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { ProjectDetailsPanel } from "@/components/ui/ProjectDetailsPanel";
import { ProjectSelector } from "@/components/ui/ProjectSelector";
import { SectionShell } from "@/components/ui/SectionShell";
import { SimulationControls } from "@/components/ui/SimulationControls";

gsap.registerPlugin(ScrollTrigger);

const ProjectWorldCanvas = dynamic(
  () =>
    import("@/components/scenes/projects/ProjectWorldCanvas").then(
      (mod) => mod.ProjectWorldCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#050608]">
        <LoadingIndicator label="LOADING PROJECT WORLD" />
      </div>
    ),
  }
);

export function ProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inViewport = useInViewport(sectionRef);
  const reducedMotion = useReducedMotion();

  const [activeWorld, setActiveWorld] = useState<ProjectWorldId>("navigation");
  const [revealProgress, setRevealProgress] = useState(0);
  const [cameraResetKey, setCameraResetKey] = useState(0);

  // World 1: Blind Navigation Simulation State
  const [navState, setNavState] = useState<NavigationSimState>({
    running: true,
    obstacles: DEFAULT_OBSTACLES,
    detectedObstacleId: null,
    simulatedDistanceM: null,
    alertActive: false,
    voiceEnabled: false,
  });

  // World 2: Ocean Hazard Reporting Simulation State
  const [oceanLocationId, setOceanLocationId] =
    useState<ReportLocationId>("north-cove");
  const [oceanHazard, setOceanHazard] = useState<DemoHazardCategory>(
    DEMO_HAZARD_CATEGORIES[0]
  );
  const [oceanReports, setOceanReports] = useState<DemoHazardReport[]>([]);
  const [dashboardOpen, setDashboardOpen] = useState(false);

  // World 3: IoT Smart Home Simulation State
  const [smartHomeState, setSmartHomeState] = useState<SmartHomeState>({
    lightOn: true,
    fanOn: false,
    applianceOn: false,
    activeChannel: null,
    activeLabel: null,
  });

  // Staged reveal animation when scrolling into Projects or switching worlds
  useEffect(() => {
    if (reducedMotion) return;

    const el = sectionRef.current;
    if (!el) return;

    const proxy = { progress: 0 };
    const tween = gsap.to(proxy, {
      progress: 1,
      duration: 1.15,
      ease: "power2.out",
      paused: true,
      onUpdate: () => setRevealProgress(proxy.progress),
    });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 78%",
      once: true,
      onEnter: () => tween.play(),
    });

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      tween.play();
    }

    return () => {
      trigger.kill();
      tween.kill();
    };
  }, [reducedMotion, activeWorld]);

  const effectiveReveal = reducedMotion ? 1 : revealProgress;

  const activeProject = useMemo(
    () =>
      PROJECT_WORLDS.find((p) => p.id === activeWorld) ?? PROJECT_WORLDS[0],
    [activeWorld]
  );

  // Optional browser speech synthesis only when user explicitly enables voice alerts
  const speakAlert = useCallback(
    (msg: string) => {
      if (
        !navState.voiceEnabled ||
        typeof window === "undefined" ||
        !("speechSynthesis" in window)
      ) {
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(msg);
      utter.rate = 1.05;
      window.speechSynthesis.speak(utter);
    },
    [navState.voiceEnabled]
  );

  const handleNavDetectionChange = useCallback(
    (id: string | null, dist: number | null) => {
      setNavState((prev) => {
        if (prev.detectedObstacleId === id && prev.simulatedDistanceM === dist) {
          return prev;
        }
        return {
          ...prev,
          detectedObstacleId: id,
          simulatedDistanceM: dist,
          alertActive: id !== null,
        };
      });
      if (id !== null) {
        speakAlert("Obstacle detected ahead");
      }
    },
    [speakAlert]
  );

  const handleNavAddObstacle = () => {
    setNavState((prev) => {
      const nextSlot =
        EXTRA_OBSTACLE_SLOTS[prev.obstacles.length % EXTRA_OBSTACLE_SLOTS.length];
      return {
        ...prev,
        obstacles: [
          ...prev.obstacles,
          {
            id: `obs-${Date.now()}`,
            ...nextSlot,
          },
        ],
      };
    });
  };

  const handleOceanSubmitReport = () => {
    const loc =
      REPORT_LOCATIONS.find((l) => l.id === oceanLocationId) ??
      REPORT_LOCATIONS[0];
    const newReport: DemoHazardReport = {
      id: `rep-${Date.now()}`,
      locationId: loc.id,
      locationLabel: loc.label,
      hazard: oceanHazard,
      status: "Pending Validation",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
    };
    setOceanReports((prev) => [newReport, ...prev.slice(0, 4)]);
    setDashboardOpen(true);
  };

  const handleSmartHomeCommand = (channel: SmartHomeChannel, label: string) => {
    setSmartHomeState((prev) => ({
      lightOn: channel === 1 ? !prev.lightOn : prev.lightOn,
      fanOn: channel === 2 ? !prev.fanOn : prev.fanOn,
      applianceOn: channel === 3 ? !prev.applianceOn : prev.applianceOn,
      activeChannel: channel,
      activeLabel: label,
    }));
  };

  const handleResetSimulation = () => {
    setCameraResetKey((k) => k + 1);
    if (activeWorld === "navigation") {
      setNavState({
        running: true,
        obstacles: DEFAULT_OBSTACLES,
        detectedObstacleId: null,
        simulatedDistanceM: null,
        alertActive: false,
        voiceEnabled: false,
      });
    } else if (activeWorld === "ocean") {
      setOceanReports([]);
      setOceanLocationId("north-cove");
      setOceanHazard(DEMO_HAZARD_CATEGORIES[0]);
      setDashboardOpen(false);
    } else {
      setSmartHomeState({
        lightOn: true,
        fanOn: false,
        applianceOn: false,
        activeChannel: null,
        activeLabel: null,
      });
    }
  };

  const handlePrevProject = () => {
    const idx = PROJECT_WORLDS.findIndex((p) => p.id === activeWorld);
    const prev =
      PROJECT_WORLDS[(idx - 1 + PROJECT_WORLDS.length) % PROJECT_WORLDS.length];
    setActiveWorld(prev.id);
  };

  const handleNextProject = () => {
    const idx = PROJECT_WORLDS.findIndex((p) => p.id === activeWorld);
    const next = PROJECT_WORLDS[(idx + 1) % PROJECT_WORLDS.length];
    setActiveWorld(next.id);
  };

  return (
    <SectionShell
      id="projects"
      eyebrow="04 // Interactive 3D Project Worlds"
      title="IDEAS INTO REALITY"
      phaseBadge="Phase 4 · Engineering Simulations"
    >
      <div ref={sectionRef} className="space-y-6">
        <p className="-mt-6 max-w-2xl text-sm text-[#8B95A5] sm:text-base">
          Explore the engineering behind my projects through interactive
          simulations.
        </p>

        {/* Project Selection Tabs + Prev/Next/Reset */}
        <ProjectSelector
          activeWorld={activeWorld}
          onSelect={(id) => setActiveWorld(id)}
          onPrev={handlePrevProject}
          onNext={handleNextProject}
          onResetSimulation={handleResetSimulation}
        />

        {/* Wide Cinematic 3D Diorama Canvas */}
        <div
          className="relative h-[400px] w-full overflow-hidden rounded-sm border border-[#C0C7D1]/15 bg-[#050608] sm:h-[500px] lg:h-[560px]"
          style={{ touchAction: "pan-y" }}
        >
          <ProjectWorldCanvas
            inViewport={inViewport}
            activeWorld={activeWorld}
            revealProgress={effectiveReveal}
            cameraResetKey={cameraResetKey}
            navState={navState}
            onNavDetectionChange={handleNavDetectionChange}
            oceanReports={oceanReports}
            oceanLocationId={oceanLocationId}
            smartHomeState={smartHomeState}
          />

          {/* Top Canvas Telemetry Bar */}
          <div className="pointer-events-none absolute top-3 right-3 left-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8B95A5]">
              {activeProject.worldName}
            </span>

            <button
              type="button"
              onClick={() => setCameraResetKey((k) => k + 1)}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-sm border border-[#C0C7D1]/25 bg-[#0D1015]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#C0C7D1] transition-colors hover:border-[#00D9FF]/50 hover:text-[#00D9FF] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset Camera
            </button>
          </div>
        </div>

        {/* Context-Specific Interactive Simulation Controls */}
        <SimulationControls
          activeWorld={activeWorld}
          navState={navState}
          onNavToggleRun={() =>
            setNavState((prev) => ({ ...prev, running: !prev.running }))
          }
          onNavAddObstacle={handleNavAddObstacle}
          onNavClearObstacles={() =>
            setNavState((prev) => ({
              ...prev,
              obstacles: [],
              detectedObstacleId: null,
              simulatedDistanceM: null,
              alertActive: false,
            }))
          }
          onNavToggleVoice={() =>
            setNavState((prev) => ({
              ...prev,
              voiceEnabled: !prev.voiceEnabled,
            }))
          }
          oceanLocationId={oceanLocationId}
          oceanHazard={oceanHazard}
          oceanReports={oceanReports}
          dashboardOpen={dashboardOpen}
          onOceanSelectLocation={(id) => setOceanLocationId(id)}
          onOceanSelectHazard={(h) => setOceanHazard(h)}
          onOceanSubmitReport={handleOceanSubmitReport}
          onOceanToggleDashboard={() => setDashboardOpen((d) => !d)}
          smartHomeState={smartHomeState}
          onSmartHomeCommand={handleSmartHomeCommand}
          onResetSimulation={handleResetSimulation}
        />

        {/* Verified Project Details & Technical Workflow */}
        <ProjectDetailsPanel project={activeProject} />
      </div>
    </SectionShell>
  );
}
