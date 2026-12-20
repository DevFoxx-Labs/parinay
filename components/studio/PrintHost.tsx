"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { BiodataDocument } from "@/components/biodata/BiodataDocument";
import type { BiodataProfile } from "@/lib/biodata/schema";
import { designFontVariables } from "@/lib/fonts";
import type { BiodataDesign } from "@/lib/design/types";
import { createStore, useStore } from "@/lib/store/core";

interface PrintJob {
  design: BiodataDesign;
  profile: BiodataProfile;
  src: string | null;
  title: string;
}

const printStore = createStore<PrintJob | null>(null);

/** Download PDF = the browser's print dialog with only the biodata pages, A4, no margins. */
export function requestPrint(job: PrintJob) {
  printStore.set(job);
}

export function PrintHost() {
  const job = useStore(printStore, (s) => s);

  useEffect(() => {
    if (!job) return;
    let cancelled = false;
    const previousTitle = document.title;
    const done = () => {
      document.body.classList.remove("vp-printing");
      document.title = previousTitle;
      printStore.set(null);
    };
    (async () => {
      document.body.classList.add("vp-printing");
      // the PDF file name comes from the document title in most browsers
      document.title = job.title;
      await document.fonts.ready;
      const imgs = Array.from(document.querySelectorAll<HTMLImageElement>("#vp-print-root img"));
      await Promise.all(imgs.map((img) => img.decode().catch(() => undefined)));
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      if (cancelled) return;
      window.addEventListener("afterprint", done, { once: true });
      window.print();
      // some browsers don't fire afterprint reliably
      setTimeout(() => {
        if (printStore.get() === job) done();
      }, 1500);
    })();
    return () => {
      cancelled = true;
    };
  }, [job]);

  if (!job) return null;
  return createPortal(
    <div id="vp-print-root" aria-hidden="true" className={designFontVariables}>
      <BiodataDocument design={job.design} profile={job.profile} photoSrc={job.src} />
    </div>,
    document.body,
  );
}
