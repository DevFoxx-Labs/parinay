"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "./Icon";

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "xl";
}

/** Accessible modal built on the native <dialog> element (focus trap + Esc for free). Body scrolls, header/footer stay. */
export function Dialog({ open, onClose, title, description, children, footer, size = "md" }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const width = size === "sm" ? "max-w-md" : size === "xl" ? "max-w-6xl" : "max-w-xl";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="vp-dialog-title"
      className={`m-auto w-[calc(100vw-1.5rem)] ${width} max-h-[90vh] overflow-hidden rounded-2xl border border-ui-border bg-ui-surface p-0 text-ui-text shadow-2xl`}
    >
      {open && (
        <div className="flex max-h-[90vh] flex-col">
          <div className="flex items-start gap-3 border-b border-ui-border px-5 py-4">
            <div className="min-w-0 flex-1">
              <h2 id="vp-dialog-title" className="font-display text-xl font-semibold text-ui-primary">
                {title}
              </h2>
              {description && <p className="mt-1 text-sm text-ui-muted">{description}</p>}
            </div>
            <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 rounded-lg p-2 text-ui-muted hover:bg-ui-surface-2">
              <Icon name="close" size={20} />
            </button>
          </div>
          <div className="ui-scroll min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
          {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-ui-border px-5 py-3">{footer}</div>}
        </div>
      )}
    </dialog>
  );
}
