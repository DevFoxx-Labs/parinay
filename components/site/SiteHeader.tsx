"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Logo } from "./Logo";

export const NAV: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/templates", label: "Templates", icon: "grid" },
  { href: "/studio", label: "Design Studio", icon: "leaf" },
  { href: "/inspiration", label: "Inspiration", icon: "book" },
  { href: "/my-designs", label: "My Designs", icon: "heart" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteHeader({ actions }: { actions?: ReactNode }) {
  const pathname = usePathname();
  return (
    <header className="ui-brandbar sticky top-0 z-40 text-[#fbefd6] shadow-[0_2px_0_rgb(197_154_62/0.55)] print:hidden">
      <div className="mx-auto flex h-16 max-w-[1680px] items-center gap-2 px-3 sm:gap-4 sm:px-5 lg:h-[76px]">
        <Logo />
        <nav aria-label="Main" className="ml-4 hidden flex-1 items-stretch justify-center gap-1 self-stretch xl:flex">
          {NAV.map((n) => {
            const active = isActive(pathname, n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 px-4 text-[13px] transition-colors ${
                  active ? "text-[#f3d58a]" : "text-[#fbefd6]/85 hover:text-white"
                }`}
              >
                <Icon name={n.icon} size={22} strokeWidth={1.4} />
                {n.label}
                {active && <span className="absolute inset-x-3 bottom-0 h-[3px] rounded-t bg-[#e3bf6a]" />}
              </Link>
            );
          })}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">{actions}</div>
      </div>
      {/* compact nav for tablets and phones */}
      <nav aria-label="Main" className="ui-scroll flex gap-1 overflow-x-auto border-t border-white/10 px-2 py-1.5 xl:hidden">
        {NAV.map((n) => {
          const active = isActive(pathname, n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active ? "page" : undefined}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] ${active ? "bg-white/15 text-[#f3d58a]" : "text-[#fbefd6]/85"}`}
            >
              <Icon name={n.icon} size={16} />
              {n.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
