export function LoadingIndicator({ label = "INITIALIZING CORE" }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 text-center"
    >
      <div className="relative h-10 w-10">
        <span className="absolute inset-0 rounded-full border border-[#C0C7D1]/20" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#00D9FF]" />
        <span className="absolute inset-2.5 rounded-full bg-[#00D9FF]/20" />
      </div>
      <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#8B95A5]">
        {label}
      </span>
    </div>
  );
}
