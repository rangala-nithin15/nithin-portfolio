export type SmartHomeChannel = 1 | 2 | 3;

export interface SmartHomeState {
  lightOn: boolean;
  fanOn: boolean;
  applianceOn: boolean;
  activeChannel: SmartHomeChannel | null;
  activeLabel: string | null;
}

export const ILLUSTRATIVE_GESTURE_COMMANDS: {
  channel: SmartHomeChannel;
  label: string;
  gestureHint: string;
  target: string;
}[] = [
  {
    channel: 1,
    label: "Toggle Light",
    gestureHint: "Demo Gesture 1 (Index Up)",
    target: "CH1 · Room Light",
  },
  {
    channel: 2,
    label: "Toggle Fan",
    gestureHint: "Demo Gesture 2 (Two Fingers)",
    target: "CH2 · Ceiling Fan",
  },
  {
    channel: 3,
    label: "Toggle Demo Appliance",
    gestureHint: "Demo Gesture 3 (Open Palm)",
    target: "CH3 · Smart Console",
  },
];
