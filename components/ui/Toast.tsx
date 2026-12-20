"use client";

import { useEffect } from "react";
import { createStore, useStore } from "@/lib/store/core";
import { Icon } from "./Icon";

type Tone = "success" | "error" | "info";
interface ToastItem {
  id: number;
  tone: Tone;
  message: string;
}

const toastStore = createStore<ToastItem[]>([]);
let seq = 0;

export function toast(message: string, tone: Tone = "success") {
  const id = ++seq;
  toastStore.set((list) => [...list.slice(-2), { id, tone, message }]);
  setTimeout(() => toastStore.set((list) => list.filter((t) => t.id !== id)), tone === "error" ? 6000 : 3200);
}

const TONE = {
  success: { icon: "checkCircle", cls: "text-ui-success" },
  error: { icon: "alert", cls: "text-ui-primary" },
  info: { icon: "info", cls: "text-ui-gold-dark" },
} as const;

export function ToastHost() {
  const list = useStore(toastStore, (s) => s);
  useEffect(() => () => toastStore.set([]), []);
  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-20 z-[60] flex flex-col items-center gap-2 px-4 lg:bottom-6">
      {list.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto flex max-w-md items-start gap-2.5 rounded-xl border border-ui-border bg-ui-surface px-4 py-3 text-sm text-ui-text shadow-lg shadow-black/10"
        >
          <span className={TONE[t.tone].cls}>
            <Icon name={TONE[t.tone].icon} size={18} />
          </span>
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
