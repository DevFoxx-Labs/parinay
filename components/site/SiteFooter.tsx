import Link from "next/link";
import { ClearDataButton } from "./ClearDataButton";
import { LotusMark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-ui-border bg-ui-surface-2 print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3">
          <LotusMark size={36} />
          <div>
            <p className="font-display text-lg font-semibold text-ui-primary">VivahPatra</p>
            <p className="max-w-xs text-sm text-ui-muted">Your biodata stays on your device. No accounts, no trackers.</p>
          </div>
        </div>
        <nav aria-label="Legal" className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
          <Link className="text-ui-text hover:text-ui-primary" href="/legal/privacy">
            Privacy Notice
          </Link>
          <Link className="text-ui-text hover:text-ui-primary" href="/legal/privacy/hi">
            गोपनीयता सूचना
          </Link>
          <Link className="text-ui-text hover:text-ui-primary" href="/legal/terms">
            Terms of Service
          </Link>
          <Link className="text-ui-text hover:text-ui-primary" href="/legal/cookies">
            Cookie &amp; Storage Policy
          </Link>
          <Link className="text-ui-text hover:text-ui-primary" href="/legal">
            Privacy &amp; Legal
          </Link>
          <ClearDataButton className="text-left text-ui-primary underline-offset-2 hover:underline" />
        </nav>
      </div>
    </footer>
  );
}
