"use client";

import { Button } from "@/components/ui/Button";
import { PanelCard } from "@/components/ui/Controls";
import { Icon } from "@/components/ui/Icon";
import { designWarnings } from "@/lib/design/compose";
import type { BiodataDesign } from "@/lib/design/types";
import { updateDesign } from "@/lib/store/studio";
import type { BiodataProfile } from "@/lib/biodata/schema";

interface ExportStepProps {
  design: BiodataDesign;
  profile: BiodataProfile;
  hasPhoto: boolean;
  overflowPages: number[];
  onDownload: () => void;
  onSave: () => void;
  onShare: () => void;
  onGoTo: (step: "personal" | "design") => void;
}

export function ExportStep({ design, profile, hasPhoto, overflowPages, onDownload, onSave, onShare, onGoTo }: ExportStepProps) {
  const warnings = designWarnings(design);
  const hasName = !!profile.values.fullName?.trim();
  const checks = [
    { ok: hasName, label: "Your name is filled in", fix: !hasName ? { label: "Add name", run: () => onGoTo("personal") } : undefined },
    { ok: hasPhoto, optional: true, label: "Photo added (optional)", fix: !hasPhoto ? { label: "Add photo", run: () => onGoTo("personal") } : undefined },
    {
      ok: overflowPages.length === 0,
      label: overflowPages.length ? `Some content doesn't fit on page ${overflowPages.map((p) => p + 1).join(", ")}` : "Everything fits on the page",
      fix: overflowPages.length
        ? {
            label: "Make it fit",
            run: () =>
              updateDesign((d) => ({
                ...d,
                section: { ...d.section, spacing: "compact" },
                typography: { ...d.typography, bodyScale: Math.max(0.86, d.typography.bodyScale - 0.06), headingScale: Math.max(0.86, d.typography.headingScale - 0.06) },
              })),
          }
        : undefined,
    },
    { ok: !warnings.some((w) => w.level === "warn"), label: warnings.some((w) => w.level === "warn") ? "Some colours may be hard to read" : "Colours are easy to read" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <PanelCard title="Preview & Export" badge="Step 6 of 6">
        <ul className="flex flex-col gap-2">
          {checks.map((c) => (
            <li key={c.label} className="flex flex-wrap items-center gap-3 rounded-xl bg-white px-3 py-2.5 ring-1 ring-ui-border">
              <span className={c.ok ? "text-ui-success" : c.optional ? "text-ui-muted" : "text-ui-warn"}>
                <Icon name={c.ok ? "checkCircle" : c.optional ? "info" : "alert"} size={20} />
              </span>
              <span className="min-w-0 flex-1 text-sm">{c.label}</span>
              {c.fix && (
                <Button size="sm" variant="outline" onClick={c.fix.run}>
                  {c.fix.label}
                </Button>
              )}
            </li>
          ))}
        </ul>
        {warnings.length > 0 && (
          <ul className="mt-3 flex flex-col gap-2">
            {warnings.map((w) => (
              <li key={w.id} className="flex flex-wrap items-center gap-2 rounded-xl bg-ui-warn-soft px-3 py-2 text-sm text-ui-warn">
                <Icon name={w.level === "warn" ? "alert" : "info"} size={16} />
                <span className="min-w-0 flex-1">{w.message}</span>
                {w.fix && (
                  <Button size="sm" variant="outline" onClick={() => updateDesign(w.fix!.apply)}>
                    {w.fix.label}
                  </Button>
                )}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          <Button size="lg" icon="download" onClick={onDownload} disabled={!hasName}>
            Download PDF
          </Button>
          <Button size="lg" variant="outline" icon="save" onClick={onSave}>
            Save version
          </Button>
          <Button size="lg" variant="outline" icon="share" onClick={onShare}>
            Share design
          </Button>
        </div>
        {!hasName && <p className="mt-2 text-sm text-ui-warn">Add your name before downloading.</p>}
      </PanelCard>
      <PanelCard title="Getting a perfect PDF">
        <ol className="list-decimal space-y-1.5 pl-5 text-sm text-ui-text">
          <li>
            In the print window choose <strong>Save as PDF</strong> as the destination.
          </li>
          <li>
            Paper size <strong>A4</strong>, margins <strong>None</strong>.
          </li>
          <li>
            Turn on <strong>Background graphics</strong> so colours and borders are included.
          </li>
          <li>On phones, use the share button in the print preview to send the PDF on WhatsApp.</li>
        </ol>
      </PanelCard>
    </div>
  );
}
