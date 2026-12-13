import { ArrowUpRight, FileText, Layers } from "lucide-react";
import {
  CONTACT_CHANNELS,
  type ContactChannelId,
  type ContactChannelItem,
} from "@/data/portfolio";
import { Button, LinkButton } from "./Button";

interface ContactChannelsProps {
  selectedId: ContactChannelId | null;
  onSelect: (id: ContactChannelId) => void;
  onOpenQuickView: () => void;
  onOpenResumeNotice: () => void;
}

export function ContactChannels({
  selectedId,
  onSelect,
  onOpenQuickView,
  onOpenResumeNotice,
}: ContactChannelsProps) {
  const activeChannel: ContactChannelItem =
    CONTACT_CHANNELS.find((c) => c.id === selectedId) ?? CONTACT_CHANNELS[0];

  return (
    <div className="space-y-5">
      {/* Channel Selector Cards */}
      <div
        role="group"
        aria-label="Professional Contact Channels"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {CONTACT_CHANNELS.map((channel) => {
          const active = selectedId === channel.id;
          return (
            <button
              key={channel.id}
              type="button"
              onClick={() => onSelect(channel.id)}
              aria-pressed={active}
              className={`rounded-sm border p-4 text-left transition-colors cursor-pointer ${
                active
                  ? "border-[#00D9FF] bg-[#00D9FF]/10"
                  : "border-[#C0C7D1]/15 bg-[#0D1015] hover:border-[#C0C7D1]/35"
              }`}
            >
              <span
                className="block font-mono text-[10px] uppercase tracking-wider"
                style={{ color: channel.accentColor }}
              >
                {channel.label}
              </span>
              <span className="mt-1 block text-xs font-medium text-[#F5F5F5]">
                {channel.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Channel Details + Explicit Action Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#C0C7D1]/15 bg-[#0D1015] p-5">
        <div className="max-w-xl">
          <p
            className="font-mono text-[11px] uppercase tracking-[0.2em]"
            style={{ color: activeChannel.accentColor }}
          >
            {activeChannel.label} · {activeChannel.subtitle}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#8B95A5]">
            {activeChannel.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {activeChannel.href ? (
            <LinkButton
              variant="primary"
              href={activeChannel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs"
            >
              {activeChannel.actionLabel}
              <ArrowUpRight className="h-4 w-4" />
            </LinkButton>
          ) : activeChannel.id === "quickview" ? (
            <Button
              variant="primary"
              onClick={onOpenQuickView}
              className="text-xs"
            >
              <Layers className="h-4 w-4" />
              {activeChannel.actionLabel}
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={onOpenResumeNotice}
              className="text-xs"
            >
              <FileText className="h-4 w-4" />
              {activeChannel.actionLabel}
            </Button>
          )}

          {/* Always-available direct links */}
          <LinkButton
            variant="secondary"
            href="https://github.com/rangala-nithin15"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </LinkButton>
          <LinkButton
            variant="secondary"
            href="https://linkedin.com/in/rangala-nithin"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </LinkButton>
        </div>
      </div>
    </div>
  );
}
