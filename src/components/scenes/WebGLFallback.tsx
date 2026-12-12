export function WebGLFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#050608] engineering-grid"
    >
      <div className="relative h-72 w-72 sm:h-96 sm:w-96">
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full opacity-75"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer mechanical ring */}
          <circle
            cx="160"
            cy="160"
            r="142"
            stroke="#C0C7D1"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="10 6"
          />
          <circle
            cx="160"
            cy="160"
            r="118"
            stroke="#00D9FF"
            strokeOpacity="0.28"
            strokeWidth="1.2"
            strokeDasharray="36 14"
          />

          {/* Motherboard & Socket Frame */}
          <rect
            x="64"
            y="64"
            width="192"
            height="192"
            rx="4"
            fill="#0D1015"
            stroke="#C0C7D1"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
          <rect
            x="92"
            y="92"
            width="136"
            height="136"
            rx="3"
            fill="#050608"
            stroke="#C0C7D1"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />

          {/* Radial circuit traces */}
          <path
            d="M160 32V92M160 228V288M32 160H92M228 160H288M76 76L114 114M244 76L206 114M76 244L114 206M244 244L206 206"
            stroke="#00D9FF"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />

          {/* Central Core Die */}
          <rect
            x="128"
            y="128"
            width="64"
            height="64"
            rx="2"
            fill="#0D1015"
            stroke="#00D9FF"
            strokeWidth="1.5"
          />
          <rect
            x="144"
            y="144"
            width="32"
            height="32"
            rx="1"
            fill="#00D9FF"
            fillOpacity="0.22"
            stroke="#00D9FF"
            strokeWidth="1"
          />
        </svg>
      </div>
    </div>
  );
}
