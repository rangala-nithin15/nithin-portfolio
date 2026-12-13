export function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function attachContextLossGuard(
  domElement: HTMLCanvasElement,
  onLost: () => void
) {
  const handleLost = (event: Event) => {
    event.preventDefault();
    onLost();
  };
  domElement.addEventListener("webglcontextlost", handleLost, false);
}
