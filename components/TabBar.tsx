"use client";

import { useEffect, useState, useTransition } from "react";
import clsx from "clsx";
import { useRouter } from "next/navigation";
import { Home, Sigma, LineChart, Ruler, BookOpen, Loader2 } from "lucide-react";

const tabs = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/tests", label: "Tests", icon: Sigma },
  { href: "/visualizer", label: "Viz", icon: LineChart },
  { href: "/sample-size", label: "n", icon: Ruler },
  { href: "/library", label: "Library", icon: BookOpen },
];

export function TabBar({ pathname }: { pathname: string }) {
  const router = useRouter();
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    tabs.forEach((t) => router.prefetch(t.href));
  }, [router]);

  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 flex justify-center pb-3">
      <div className="w-full max-w-[430px] px-4">
        <div className="glass rounded-ios shadow-ios-sm hairline border">
          <div className="grid grid-cols-5 px-2 py-2">
            {tabs.map((t) => {
              const active = pathname === t.href || (t.href !== "/home" && pathname.startsWith(t.href));
              const Icon = t.icon;
              const loading = pendingHref === t.href && isPending;
              return (
                <button
                  key={t.href}
                  type="button"
                  onClick={() => {
                    if (active) return;
                    setPendingHref(t.href);
                    startTransition(() => {
                      router.push(t.href);
                    });
                  }}
                  className={clsx(
                    "flex flex-col items-center gap-1 rounded-2xl px-1 py-2 text-[11px] transition",
                    active ? "text-text" : "text-muted/80"
                  )}
                >
                  <div
                    className={clsx(
                      "flex h-9 w-9 items-center justify-center rounded-2xl transition",
                      active ? "bg-tint shadow-ios-sm" : "bg-transparent"
                    )}
                  >
                    {loading ? <Loader2 size={16} className="animate-spin" /> : <Icon size={18} />}
                  </div>
                  <div className="leading-none">{t.label}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
