"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ProfileMenu } from "@/components/site/ProfileMenu";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { toast } from "@/components/ui/Toast";
import { PLACEHOLDER_PROFILE } from "@/lib/biodata/samples";
import { DESIGN_TABS, isStepComplete, STEPS, type DesignTab, type StepId } from "@/lib/biodata/steps";
import { applyTheme } from "@/lib/design/compose";
import { decodeDesign } from "@/lib/design/sanitize";
import { THEME_BY_ID } from "@/lib/design/themes";
import { applyDesignOnly, persistNow, redo, undo, updateDesign } from "@/lib/store/studio";
import { DesignPanel } from "./DesignPanels";
import { CompareDialog, SaveDialog, ShareDialog } from "./Dialogs";
import { ExportStep } from "./ExportStep";
import { isProfileEmpty, useHydrated, usePhotoSrc, useStudio } from "./hooks";
import { PreviewPane } from "./PreviewPane";
import { PrintHost, requestPrint } from "./PrintHost";
import { ProfileStep } from "./ProfileStep";

const TAB_ICON: Record<DesignTab, IconName> = {
  themes: "palette",
  layouts: "layout",
  borders: "frame",
  backgrounds: "image",
  patterns: "flower",
  typography: "text",
  colors: "colors",
  photo: "imageComposition",
  ornaments: "sparkle",
  sections: "layers",
};

function StepNav({
  step,
  tab,
  values,
  onStep,
  onTab,
}: {
  step: StepId;
  tab: DesignTab;
  values: Record<string, string | undefined>;
  onStep: (s: StepId) => void;
  onTab: (t: DesignTab) => void;
}) {
  return (
    <nav aria-label="Biodata steps" className="flex flex-col gap-2">
      {STEPS.map((s) => {
        const active = s.id === step;
        const done = isStepComplete(s, values);
        return (
          <div key={s.id}>
            <button
              type="button"
              onClick={() => onStep(s.id)}
              aria-current={active ? "step" : undefined}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[15px] transition ${
                active ? "bg-ui-primary text-white shadow-md shadow-ui-primary/20" : "bg-ui-surface text-ui-text ring-1 ring-ui-border hover:ring-ui-border-strong"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                  active ? "bg-[#e3bf6a] text-[#3a2405]" : "bg-ui-gold-soft text-ui-gold-dark ring-1 ring-ui-gold/50"
                }`}
              >
                {s.number}
              </span>
              <span className="min-w-0 flex-1 truncate font-medium">{s.title}</span>
              {done && <Icon name="check" size={18} className={active ? "text-[#f3d58a]" : "text-ui-success"} label="Complete" />}
            </button>
            {s.id === "design" && active && (
              <ul className="mt-2 flex flex-col gap-0.5 pl-2">
                {DESIGN_TABS.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => onTab(t.id)}
                      aria-current={tab === t.id ? "page" : undefined}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm ${
                        tab === t.id ? "bg-ui-primary-soft font-semibold text-ui-primary" : "text-ui-text hover:bg-ui-surface-2"
                      }`}
                    >
                      <Icon name={TAB_ICON[t.id]} size={18} className={tab === t.id ? "text-ui-primary" : "text-ui-muted"} />
                      {t.title}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );
}

function StudioSkeleton() {
  return (
    <div className="grid min-h-0 flex-1 animate-pulse gap-4 p-4 lg:grid-cols-[250px_minmax(0,1fr)_minmax(0,0.95fr)]" aria-busy="true" aria-label="Loading studio">
      <div className="hidden flex-col gap-2 lg:flex">
        {Array.from({ length: 6 }, (_, k) => (
          <div key={k} className="h-12 rounded-xl bg-ui-surface ring-1 ring-ui-border" />
        ))}
      </div>
      <div className="h-[70vh] rounded-2xl bg-ui-surface ring-1 ring-ui-border" />
      <div className="hidden rounded-2xl bg-[#efe6d8] lg:block" />
    </div>
  );
}

/** Which step to open first, from ?step= / ?d= / ?theme= (client only; the studio renders after hydration). */
function initialStep(): StepId {
  if (typeof window === "undefined") return "personal";
  const q = new URLSearchParams(window.location.search);
  const stepParam = q.get("step");
  if (stepParam && STEPS.some((x) => x.id === stepParam)) return stepParam as StepId;
  if (q.get("d") || (q.get("theme") && THEME_BY_ID.has(q.get("theme")!))) return "design";
  return "personal";
}

export function StudioApp() {
  const hydrated = useHydrated();
  const s = useStudio();
  const src = usePhotoSrc(s.profile.photoId);
  const [step, setStep] = useState<StepId>(initialStep);
  const [tab, setTab] = useState<DesignTab>("themes");
  const [mobileView, setMobileView] = useState<"edit" | "preview">("edit");
  const [dialog, setDialog] = useState<null | "save" | "share" | "compare">(null);
  const [overflow, setOverflow] = useState<number[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);

  const ghost = isProfileEmpty(s.profile.values);
  const previewProfile = ghost ? { ...s.profile, values: PLACEHOLDER_PROFILE } : s.profile;

  // shared design links (?d=) and inspiration/template links (?theme=) — applied once, design only
  useEffect(() => {
    if (!hydrated) return;
    const url = new URL(window.location.href);
    const code = url.searchParams.get("d");
    const theme = url.searchParams.get("theme");
    const stepParam = url.searchParams.get("step");
    if (code) {
      const design = decodeDesign(code);
      if (design) {
        applyDesignOnly(design);
        toast("Shared design applied. Your details were not changed.");
      } else {
        toast("That design link is not valid.", "error");
      }
    } else if (theme && THEME_BY_ID.has(theme)) {
      updateDesign((d) => applyTheme(d, theme));
      toast(`${THEME_BY_ID.get(theme)!.name} applied.`);
    }
    if (code || theme || stepParam) {
      url.searchParams.delete("d");
      url.searchParams.delete("theme");
      url.searchParams.delete("step");
      window.history.replaceState(null, "", url.pathname + url.search);
    }
  }, [hydrated]);

  // flush autosave when leaving
  useEffect(() => {
    const flush = () => persistNow();
    window.addEventListener("pagehide", flush);
    return () => window.removeEventListener("pagehide", flush);
  }, []);

  const download = useCallback(() => {
    const name = s.profile.values.fullName?.trim();
    if (!name) {
      toast("Add your name in Step 1 before downloading.", "error");
      setStep("personal");
      return;
    }
    if (overflow.length) toast("Some content doesn't fit on the page — check Step 6 to make it fit.", "info");
    requestPrint({ design: s.design, profile: s.profile, src, title: `${name} - Marriage Biodata` });
  }, [s.design, s.profile, src, overflow.length]);

  // keyboard shortcuts (text fields keep their own undo)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;
      const t = e.target as HTMLElement;
      const typing = t.closest("input, textarea, select, [contenteditable=true]");
      const key = e.key.toLowerCase();
      if (key === "s") {
        e.preventDefault();
        setDialog("save");
      } else if (key === "p") {
        e.preventDefault();
        download();
      } else if (!typing && key === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if (!typing && key === "y") {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [download]);

  const goStep = (id: StepId) => {
    setStep(id);
    setMobileView("edit");
    panelRef.current?.scrollTo({ top: 0 });
  };
  const goTab = (t: DesignTab) => {
    setStep("design");
    setTab(t);
    panelRef.current?.scrollTo({ top: 0 });
  };
  const stepIndex = STEPS.findIndex((x) => x.id === step);
  const current = STEPS[stepIndex];

  const actions = (
    <>
      <div className="hidden items-center gap-1 md:flex">
        <button type="button" aria-label="Undo" title="Undo (Ctrl+Z)" disabled={!s.past.length} onClick={undo} className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-white/10 disabled:opacity-35">
          <Icon name="undo" size={20} />
        </button>
        <button type="button" aria-label="Redo" title="Redo (Ctrl+Shift+Z)" disabled={!s.future.length} onClick={redo} className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-white/10 disabled:opacity-35">
          <Icon name="redo" size={20} />
        </button>
      </div>
      <Button variant="gold" size="sm" icon="save" onClick={() => setDialog("save")} className="h-10 px-4">
        <span className="hidden sm:inline">Save</span>
        <span className="sr-only sm:hidden">Save</span>
      </Button>
      <Button variant="outline" size="sm" icon="download" onClick={download} className="h-10 px-3 sm:px-4">
        <span className="hidden sm:inline">Download PDF</span>
        <span className="sr-only sm:hidden">Download PDF</span>
      </Button>
      <span className="hidden md:contents">
        <Button variant="outline" size="sm" icon="share" onClick={() => setDialog("share")} className="h-10 px-4">
          Share
        </Button>
      </span>
      <ProfileMenu />
    </>
  );

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <SiteHeader actions={actions} />
      {!hydrated ? (
        <StudioSkeleton />
      ) : (
        <div className="grid min-h-0 flex-1 lg:grid-cols-[232px_minmax(0,1fr)_minmax(0,0.92fr)] xl:grid-cols-[256px_minmax(0,1fr)_minmax(0,0.95fr)]">
          {/* step navigator (desktop) */}
          <aside className="ui-scroll hidden min-h-0 overflow-y-auto border-r border-ui-border bg-[#f7efe2] p-3 lg:block">
            <StepNav step={step} tab={tab} values={s.profile.values} onStep={goStep} onTab={goTab} />
            <p className="mt-6 flex items-center gap-2 px-2 text-xs text-ui-muted">
              <Icon name="shield" size={16} /> Autosaved on this device{s.saveError ? " — storage full!" : ""}
            </p>
          </aside>

          {/* option panel */}
          <div ref={panelRef} className={`ui-scroll min-h-0 overflow-y-auto ${mobileView === "preview" ? "hidden lg:block" : ""}`}>
            {/* step chips (tablet / phone) */}
            <div className="ui-scroll sticky top-0 z-10 flex gap-1.5 overflow-x-auto border-b border-ui-border bg-ui-bg/95 px-3 py-2 backdrop-blur lg:hidden">
              {STEPS.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  onClick={() => goStep(x.id)}
                  aria-current={x.id === step ? "step" : undefined}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm ${x.id === step ? "bg-ui-primary text-white" : "bg-ui-surface ring-1 ring-ui-border"}`}
                >
                  <span className="font-semibold">{x.number}</span> {x.title}
                </button>
              ))}
            </div>
            {step === "design" && (
              <div className="ui-scroll flex gap-1.5 overflow-x-auto px-3 pt-3 lg:hidden">
                {DESIGN_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => goTab(t.id)}
                    aria-current={tab === t.id ? "page" : undefined}
                    className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm ${tab === t.id ? "bg-ui-primary-soft font-semibold text-ui-primary" : "bg-ui-surface ring-1 ring-ui-border"}`}
                  >
                    <Icon name={TAB_ICON[t.id]} size={16} /> {t.title}
                  </button>
                ))}
              </div>
            )}
            <div className="p-3 pb-28 sm:p-4 lg:pb-6">
              {current.sections.length > 0 && <ProfileStep step={current} />}
              {step === "design" && <DesignPanel tab={tab} design={s.design} onTab={goTab} />}
              {step === "export" && (
                <ExportStep
                  design={s.design}
                  profile={s.profile}
                  hasPhoto={!!src}
                  overflowPages={overflow}
                  onDownload={download}
                  onSave={() => setDialog("save")}
                  onShare={() => setDialog("share")}
                  onGoTo={(x) => goStep(x)}
                />
              )}
              <div className="mt-4 hidden justify-between lg:flex">
                <Button variant="outline" icon="arrowLeft" disabled={stepIndex === 0} onClick={() => goStep(STEPS[stepIndex - 1].id)}>
                  Back
                </Button>
                {stepIndex < STEPS.length - 1 && (
                  <Button onClick={() => goStep(STEPS[stepIndex + 1].id)}>
                    Next: {STEPS[stepIndex + 1].title}
                    <Icon name="arrowRight" size={18} />
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* live preview */}
          <section aria-label="Live preview" className={`min-h-0 border-l border-ui-border ${mobileView === "preview" ? "block" : "hidden lg:block"}`}>
            {overflow.length > 0 && (
              <div className="flex items-center gap-2 border-b border-ui-gold/40 bg-ui-warn-soft px-4 py-2 text-sm text-ui-warn">
                <Icon name="alert" size={16} />
                <span className="flex-1">Some content doesn&apos;t fit on page {overflow.map((p) => p + 1).join(", ")}.</span>
                <button type="button" className="font-medium underline underline-offset-2" onClick={() => goStep("export")}>
                  Fix
                </button>
              </div>
            )}
            <PreviewPane design={s.design} profile={previewProfile} photoSrc={src} ghost={ghost} onOverflow={setOverflow} onCompare={() => setDialog("compare")} />
          </section>
        </div>
      )}

      {/* phone / tablet bottom bar */}
      {hydrated && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-ui-border bg-ui-surface/95 px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
          <Button variant="outline" size="icon" aria-label="Previous step" disabled={stepIndex === 0} onClick={() => goStep(STEPS[stepIndex - 1].id)}>
            <Icon name="arrowLeft" />
          </Button>
          <Button variant={mobileView === "preview" ? "primary" : "outline"} icon={mobileView === "preview" ? "edit" : "view"} className="flex-1" onClick={() => setMobileView(mobileView === "preview" ? "edit" : "preview")}>
            {mobileView === "preview" ? "Back to editing" : "Preview"}
          </Button>
          <Button size="icon" aria-label="Next step" disabled={stepIndex === STEPS.length - 1} onClick={() => goStep(STEPS[stepIndex + 1].id)}>
            <Icon name="arrowRight" />
          </Button>
        </div>
      )}

      <SaveDialog open={dialog === "save"} onClose={() => setDialog(null)} />
      <ShareDialog open={dialog === "share"} onClose={() => setDialog(null)} design={s.design} />
      <CompareDialog open={dialog === "compare"} onClose={() => setDialog(null)} />
      <PrintHost />
    </div>
  );
}
