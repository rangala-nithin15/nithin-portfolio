export type ReportLocationId = "north-cove" | "harbor-pier" | "south-reef";

export type DemoHazardCategory =
  | "High Swell"
  | "Debris / Oil Slick"
  | "Coastal Flooding";

export interface ReportLocationMeta {
  id: ReportLocationId;
  label: string;
  position: [number, number, number];
  gpsLabel: string;
}

export interface DemoHazardReport {
  id: string;
  locationId: ReportLocationId;
  locationLabel: string;
  hazard: DemoHazardCategory;
  status: "Pending Validation" | "Validated (Demo)";
  timestamp: string;
}

export const REPORT_LOCATIONS: ReportLocationMeta[] = [
  {
    id: "north-cove",
    label: "North Cove",
    position: [-2.1, 0.08, -1.65],
    gpsLabel: "13.08° N, 80.28° E (Demo)",
  },
  {
    id: "harbor-pier",
    label: "Harbor Pier",
    position: [0.35, 0.08, -1.45],
    gpsLabel: "13.06° N, 80.29° E (Demo)",
  },
  {
    id: "south-reef",
    label: "South Reef",
    position: [2.35, 0.08, -1.8],
    gpsLabel: "13.04° N, 80.28° E (Demo)",
  },
];

export const DEMO_HAZARD_CATEGORIES: DemoHazardCategory[] = [
  "High Swell",
  "Debris / Oil Slick",
  "Coastal Flooding",
];
