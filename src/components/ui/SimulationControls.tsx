"use client";

import {
  AlertTriangle,
  BarChart3,
  Pause,
  Play,
  Plus,
  Power,
  Radio,
  RotateCcw,
  Trash2,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { ProjectWorldId } from "@/data/portfolio";
import type { NavigationSimState } from "@/components/scenes/projects/navigation/types";
import {
  DEMO_HAZARD_CATEGORIES,
  REPORT_LOCATIONS,
  type DemoHazardCategory,
  type DemoHazardReport,
  type ReportLocationId,
} from "@/components/scenes/projects/ocean/types";
import {
  ILLUSTRATIVE_GESTURE_COMMANDS,
  type SmartHomeChannel,
  type SmartHomeState,
} from "@/components/scenes/projects/smarthome/types";
import { Button } from "./Button";

interface SimulationControlsProps {
  activeWorld: ProjectWorldId;
  navState: NavigationSimState;
  onNavToggleRun: () => void;
  onNavAddObstacle: () => void;
  onNavClearObstacles: () => void;
  onNavToggleVoice: () => void;
  oceanLocationId: ReportLocationId;
  oceanHazard: DemoHazardCategory;
  oceanReports: DemoHazardReport[];
  dashboardOpen: boolean;
  onOceanSelectLocation: (id: ReportLocationId) => void;
  onOceanSelectHazard: (hazard: DemoHazardCategory) => void;
  onOceanSubmitReport: () => void;
  onOceanToggleDashboard: () => void;
  smartHomeState: SmartHomeState;
  onSmartHomeCommand: (channel: SmartHomeChannel, label: string) => void;
  onResetSimulation: () => void;
}

export function SimulationControls({
  activeWorld,
  navState,
  onNavToggleRun,
  onNavAddObstacle,
  onNavClearObstacles,
  onNavToggleVoice,
  oceanLocationId,
  oceanHazard,
  oceanReports,
  dashboardOpen,
  onOceanSelectLocation,
  onOceanSelectHazard,
  onOceanSubmitReport,
  onOceanToggleDashboard,
  smartHomeState,
  onSmartHomeCommand,
  onResetSimulation,
}: SimulationControlsProps) {
  if (activeWorld === "navigation") {
    return (
      <div className="rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00D9FF]">
              Illustrative Navigation Simulation
            </p>
            <p className="mt-0.5 text-xs text-[#8B95A5]">
              {navState.detectedObstacleId
                ? `Obstacle detected (~${navState.simulatedDistanceM ?? 0.9}m) — Simulated voice & vibration alert active`
                : navState.running
                ? "Pedestrian path active · Ultrasonic & CV scan running"
                : "Simulation paused"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="primary"
              onClick={onNavToggleRun}
              className="px-3 py-1.5 text-xs"
            >
              {navState.running ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause Simulation
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Start Simulation
                </>
              )}
            </Button>

            <Button
              variant="secondary"
              onClick={onNavAddObstacle}
              className="px-3 py-1.5 text-xs"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Obstacle
            </Button>

            <Button
              variant="secondary"
              onClick={onNavClearObstacles}
              className="px-3 py-1.5 text-xs"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Obstacles
            </Button>

            <Button
              variant="ghost"
              onClick={onNavToggleVoice}
              aria-pressed={navState.voiceEnabled}
              className="px-3 py-1.5 text-xs"
            >
              {navState.voiceEnabled ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#00D9FF]" />
                  Voice Alert On
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5" />
                  Voice Muted
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (activeWorld === "ocean") {
    return (
      <div className="space-y-3 rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#38BDF8]">
              Demonstration Citizen-Reporting Workflow
            </p>
            <p className="mt-0.5 text-xs text-[#8B95A5]">
              Select a coastal zone and sample hazard to place a GPS marker and
              update the session-only demo authority dashboard.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="primary"
              onClick={onOceanSubmitReport}
              className="px-3 py-1.5 text-xs"
            >
              <Radio className="h-3.5 w-3.5" />
              Submit Demo Report
            </Button>

            <Button
              variant="secondary"
              onClick={onOceanToggleDashboard}
              aria-expanded={dashboardOpen}
              className="px-3 py-1.5 text-xs"
            >
              <BarChart3 className="h-3.5 w-3.5" />
              {dashboardOpen
                ? "Hide Authority Dashboard"
                : `View Authority Dashboard (${oceanReports.length})`}
            </Button>
          </div>
        </div>

        {/* Location & Sample Hazard Selectors */}
        <div className="grid gap-3 border-t border-[#C0C7D1]/10 pt-3 sm:grid-cols-2">
          <div>
            <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
              Select Report Location
            </span>
            <div className="flex flex-wrap gap-1.5">
              {REPORT_LOCATIONS.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => onOceanSelectLocation(loc.id)}
                  aria-pressed={oceanLocationId === loc.id}
                  className={`rounded-sm border px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                    oceanLocationId === loc.id
                      ? "border-[#00D9FF] bg-[#00D9FF]/15 text-[#00D9FF]"
                      : "border-[#C0C7D1]/15 bg-[#050608] text-[#C0C7D1] hover:border-[#C0C7D1]/35"
                  }`}
                >
                  {loc.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
              Choose Demo Hazard
            </span>
            <div className="flex flex-wrap gap-1.5">
              {DEMO_HAZARD_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onOceanSelectHazard(cat)}
                  aria-pressed={oceanHazard === cat}
                  className={`rounded-sm border px-2.5 py-1 font-mono text-xs transition-colors cursor-pointer ${
                    oceanHazard === cat
                      ? "border-[#F59E0B] bg-[#F59E0B]/15 text-[#F59E0B]"
                      : "border-[#C0C7D1]/15 bg-[#050608] text-[#C0C7D1] hover:border-[#C0C7D1]/35"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Simulated Authority Dashboard */}
        {dashboardOpen ? (
          <div className="rounded-sm border border-[#38BDF8]/30 bg-[#050608] p-3.5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                Demo Authority Dashboard (Local Simulation State)
              </span>
              <span className="font-mono text-[10px] text-[#8B95A5]">
                Active Demo Reports: {oceanReports.length}
              </span>
            </div>

            {oceanReports.length === 0 ? (
              <p className="text-xs text-[#8B95A5]">
                No demonstration reports submitted yet. Click &ldquo;Submit Demo
                Report&rdquo; to simulate citizen submission.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {oceanReports.map((r) => (
                  <li
                    key={r.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-[#C0C7D1]/10 bg-[#0D1015] px-3 py-2 text-xs"
                  >
                    <span className="flex items-center gap-2 font-medium text-[#F5F5F5]">
                      <AlertTriangle className="h-3.5 w-3.5 text-[#F59E0B]" />
                      {r.hazard} — {r.locationLabel}
                    </span>
                    <span className="font-mono text-[10px] text-[#00D9FF]">
                      {r.status} · {r.timestamp}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : null}
      </div>
    );
  }

  // Smart Home Gesture Controls
  return (
    <div className="space-y-3 rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#10B981]">
            Illustrative Demo Mappings (No Webcam Required)
          </p>
          <p className="mt-0.5 text-xs text-[#8B95A5]">
            Trigger simulated MediaPipe hand-gesture commands to animate the
            ESP32 and 4-channel relay state.
          </p>
        </div>

        <Button
          variant="ghost"
          onClick={onResetSimulation}
          className="px-3 py-1.5 text-xs"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Devices
        </Button>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {ILLUSTRATIVE_GESTURE_COMMANDS.map((cmd) => {
          const isOn =
            (cmd.channel === 1 && smartHomeState.lightOn) ||
            (cmd.channel === 2 && smartHomeState.fanOn) ||
            (cmd.channel === 3 && smartHomeState.applianceOn);

          return (
            <button
              key={cmd.channel}
              type="button"
              onClick={() => onSmartHomeCommand(cmd.channel, cmd.label)}
              aria-pressed={isOn}
              className={`flex items-center justify-between rounded-sm border p-3 text-left transition-colors cursor-pointer ${
                isOn
                  ? "border-[#10B981] bg-[#10B981]/12"
                  : "border-[#C0C7D1]/15 bg-[#050608] hover:border-[#C0C7D1]/35"
              }`}
            >
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8B95A5]">
                  {cmd.target}
                </span>
                <span className="mt-0.5 block text-xs font-medium text-[#F5F5F5]">
                  {cmd.label}
                </span>
                <span className="mt-0.5 block font-mono text-[10px] text-[#00D9FF]">
                  {cmd.gestureHint}
                </span>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-sm px-2 py-0.5 font-mono text-[10px] uppercase ${
                  isOn
                    ? "bg-[#10B981]/20 text-[#10B981]"
                    : "bg-[#1E293B] text-[#8B95A5]"
                }`}
              >
                <Power className="h-3 w-3" />
                {isOn ? "ON" : "OFF"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
