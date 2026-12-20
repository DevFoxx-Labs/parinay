"use client";

import { useId, useState } from "react";
import { FIELDS, SECTION_BY_ID, type FieldDef, type SectionId } from "@/lib/biodata/schema";
import type { StepDef } from "@/lib/biodata/steps";
import { setField } from "@/lib/store/studio";
import { Icon } from "@/components/ui/Icon";
import { PanelCard } from "@/components/ui/Controls";
import { useProfile } from "./hooks";
import { PhotoUploader } from "./PhotoUploader";

const inputCls =
  "w-full rounded-xl border border-ui-border-strong/70 bg-white px-3.5 py-2.5 text-[15px] text-ui-text placeholder:text-ui-muted/60 shadow-[inset_0_1px_0_rgb(0_0_0/0.02)] focus:border-ui-primary focus:outline-none focus:ring-2 focus:ring-ui-primary/20";

function Field({ def, value }: { def: FieldDef; value: string }) {
  const id = useId();
  const hint = def.optionalNote;
  const common = {
    id,
    value,
    maxLength: def.maxLength,
    "aria-describedby": hint ? `${id}-hint` : undefined,
  };
  let control;
  if (def.input === "textarea") {
    control = (
      <>
        <textarea {...common} rows={4} placeholder={def.placeholder} className={`${inputCls} resize-y`} onChange={(e) => setField(def.key, e.target.value)} />
        <span className="self-end text-xs tabular-nums text-ui-muted">
          {value.length}/{def.maxLength}
        </span>
      </>
    );
  } else if (def.input === "select") {
    control = (
      <select {...common} className={inputCls} onChange={(e) => setField(def.key, e.target.value)}>
        <option value="">— Select —</option>
        {def.options?.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label.en === o.label.hi ? o.label.en : `${o.label.en} · ${o.label.hi}`}
          </option>
        ))}
      </select>
    );
  } else {
    control = (
      <input
        {...common}
        type={def.input === "tel" ? "tel" : def.input === "email" ? "email" : def.input}
        inputMode={def.input === "tel" ? "tel" : undefined}
        autoComplete={def.key === "fullName" ? "name" : def.input === "email" ? "email" : def.input === "tel" ? "tel" : "off"}
        placeholder={def.placeholder}
        max={def.input === "date" ? new Date().toISOString().slice(0, 10) : undefined}
        className={inputCls}
        onChange={(e) => setField(def.key, e.target.value)}
      />
    );
  }
  return (
    <div className={`flex flex-col gap-1.5 ${def.wide || def.input === "textarea" ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="text-sm font-medium text-ui-text">
        {def.label.en} <span className="font-normal text-ui-muted">· {def.label.hi}</span>
      </label>
      {control}
      {hint && (
        <span id={`${id}-hint`} className="text-xs text-ui-muted">
          {hint}
        </span>
      )}
    </div>
  );
}

function FieldGroup({ section, values }: { section: SectionId; values: Record<string, string | undefined> }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {FIELDS.filter((f) => f.section === section).map((f) => (
        <Field key={f.key} def={f} value={values[f.key] ?? ""} />
      ))}
    </div>
  );
}

function Collapsible({ title, subtitle, children, defaultOpen }: { title: string; subtitle: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const id = useId();
  return (
    <div className="rounded-2xl border border-ui-border bg-ui-surface">
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="flex w-full items-center gap-3 px-4 py-3.5 text-left sm:px-5">
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg font-semibold text-ui-primary">{title}</span>
          <span className="block text-sm text-ui-muted">{subtitle}</span>
        </span>
        <Icon name={open ? "arrowUp" : "arrowDown"} className="text-ui-muted" />
      </button>
      {open && (
        <div id={id} className="border-t border-ui-border px-4 py-4 sm:px-5">
          {children}
        </div>
      )}
    </div>
  );
}

export function ProfileStep({ step }: { step: StepDef }) {
  const profile = useProfile();
  const values = profile.values;
  return (
    <div className="flex flex-col gap-4">
      {step.id === "personal" && (
        <>
          <PanelCard title="Personal Details" badge="Step 1 of 6">
            <div className="flex flex-col gap-5">
              <PhotoUploader />
              <FieldGroup section="header" values={values} />
              <FieldGroup section="personal" values={values} />
            </div>
          </PanelCard>
          <Collapsible title="Birth & horoscope details" subtitle="Optional — only filled details appear on your biodata">
            <FieldGroup section="birth" values={values} />
          </Collapsible>
        </>
      )}
      {step.id !== "personal" &&
        step.sections.map((sid, k) => {
          const def = SECTION_BY_ID.get(sid as Exclude<SectionId, "header">);
          return (
            <PanelCard key={sid} title={def?.title.en ?? sid} badge={k === 0 ? `Step ${step.number} of 6` : undefined}>
              {sid === "contact" && (
                <p className="mb-4 flex gap-2 rounded-xl bg-ui-warn-soft px-3 py-2.5 text-sm text-ui-warn">
                  <Icon name="info" size={18} className="mt-0.5 shrink-0" />
                  Contact details will be printed on your biodata and visible to everyone you share it with. Add only what you are comfortable sharing.
                </p>
              )}
              <FieldGroup section={sid} values={values} />
            </PanelCard>
          );
        })}
      <p className="px-1 text-sm text-ui-muted">
        <Icon name="shield" size={16} className="mr-1 inline align-[-3px]" />
        Everything you type is saved automatically on this device only. Empty fields are hidden on the biodata.
      </p>
    </div>
  );
}
