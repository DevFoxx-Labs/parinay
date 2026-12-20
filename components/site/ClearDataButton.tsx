"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { toast } from "@/components/ui/Toast";
import { clearAllLocalData } from "@/lib/store/designs";

/** "Clear all my data from this device" — DPDP erasure for on-device storage. */
export function ClearDataButton({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        Clear all my data
      </button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        size="sm"
        title="Clear all your data?"
        description="This removes your biodata draft, every saved version and all photos from this browser. It cannot be undone."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              icon="delete"
              onClick={() => {
                clearAllLocalData();
                setOpen(false);
                toast("All your data was removed from this device.");
              }}
            >
              Clear everything
            </Button>
          </>
        }
      >
        <p className="text-sm text-ui-muted">Tip: download a PDF first if you want to keep a copy of your biodata.</p>
      </Dialog>
    </>
  );
}
