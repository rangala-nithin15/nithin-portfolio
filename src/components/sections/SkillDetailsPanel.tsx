import { SKILL_HARDWARE_NODES, type HardwareComponentId } from "@/data/portfolio";

interface SkillDetailsPanelProps {
  selectedId: HardwareComponentId | null;
  onSelect: (id: HardwareComponentId) => void;
}

export function SkillDetailsPanel({
  selectedId,
  onSelect,
}: SkillDetailsPanelProps) {
  const activeNode =
    SKILL_HARDWARE_NODES.find((n) => n.id === selectedId) ??
    SKILL_HARDWARE_NODES[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Focused Hardware Inspector */}
      <div className="min-w-0 rounded-sm border border-[#00D9FF]/30 bg-[#0D1015] p-5 lg:col-span-5">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
            {activeNode.hardwareName}
          </p>
          <span className="rounded-sm border border-[#C0C7D1]/15 bg-[#050608] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#C0C7D1]">
            {activeNode.category}
          </span>
        </div>

        <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#F5F5F5]">
          {activeNode.category}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#8B95A5] sm:text-sm">
          {activeNode.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {activeNode.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-sm border border-[#00D9FF]/35 bg-[#00D9FF]/10 px-2.5 py-1 font-mono text-xs text-[#F5F5F5]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Complete Verified Skill Matrix (Accessible without 3D interaction) */}
      <div className="min-w-0 rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5 lg:col-span-7">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B95A5]">
          Complete Verified Stack
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {SKILL_HARDWARE_NODES.map((node) => {
            const isSelected = selectedId === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onSelect(node.id)}
                className={`rounded-sm border p-3 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "border-[#00D9FF]/60 bg-[#00D9FF]/10"
                    : "border-[#C0C7D1]/10 bg-[#050608] hover:border-[#C0C7D1]/30"
                }`}
              >
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[#00D9FF]">
                  {node.hardwareName}
                </span>
                <span className="mt-0.5 block text-xs font-medium text-[#F5F5F5]">
                  {node.category}
                </span>
                <span className="mt-1 block text-[11px] leading-relaxed text-[#8B95A5]">
                  {node.skills.join(" · ")}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
