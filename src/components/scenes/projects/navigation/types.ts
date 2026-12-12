export interface NavObstacle {
  id: string;
  position: [number, number, number];
  kind: "cone" | "barrier" | "crate";
  label: string;
}

export interface NavigationSimState {
  running: boolean;
  obstacles: NavObstacle[];
  detectedObstacleId: string | null;
  simulatedDistanceM: number | null;
  alertActive: boolean;
  voiceEnabled: boolean;
}

export const DEFAULT_OBSTACLES: NavObstacle[] = [
  {
    id: "obs-1",
    position: [0.45, 0.08, 1.55],
    kind: "cone",
    label: "Traffic Cone",
  },
];

export const EXTRA_OBSTACLE_SLOTS: Omit<NavObstacle, "id">[] = [
  { position: [-1.4, 0.08, 1.55], kind: "barrier", label: "Sidewalk Barrier" },
  { position: [1.8, 0.08, 1.55], kind: "crate", label: "Utility Crate" },
  { position: [-0.45, 0.08, -1.55], kind: "cone", label: "Path Hazard" },
];
