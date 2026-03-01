import Link from "next/link";
import clsx from "clsx";
import { ChevronRight } from "lucide-react";

export function IOSCard({
  href,
  title,
  subtitle,
  badge,
}: {
  href: string;
  title: string;
  subtitle?: string;
  badge?: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-ios bg-card p-4 shadow-ios-sm hairline border transition active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="text-base font-semibold">{title}</div>
            {badge ? (
              <span className="rounded-full bg-tint2 px-2 py-0.5 text-[11px] font-medium text-text">
                {badge}
              </span>
            ) : null}
          </div>
          {subtitle ? <div className="mt-1 text-sm text-muted">{subtitle}</div> : null}
        </div>
        <ChevronRight className="mt-1 shrink-0 text-muted/70" size={18} />
      </div>
    </Link>
  );
}
