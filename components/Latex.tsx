"use client";

import { useEffect, useMemo, useState } from "react";
import katex from "katex";
import clsx from "clsx";

const latexCache = new Map<string, string>();

export function Latex({
  latex,
  block = false,
  className,
}: {
  latex: string;
  block?: boolean;
  className?: string;
}) {
  const cacheKey = useMemo(() => `${block ? "block" : "inline"}::${latex}`, [block, latex]);
  const [html, setHtml] = useState<string | null>(() => latexCache.get(cacheKey) ?? null);

  useEffect(() => {
    const cached = latexCache.get(cacheKey);
    if (cached) {
      setHtml(cached);
      return;
    }

    setHtml(null);
    const timer = window.setTimeout(() => {
      const rendered = katex.renderToString(latex, {
        throwOnError: false,
        displayMode: block,
        strict: "ignore",
      });
      latexCache.set(cacheKey, rendered);
      setHtml(rendered);
    }, 70);

    return () => window.clearTimeout(timer);
  }, [cacheKey, latex, block]);

  if (!html) {
    if (block) {
      return (
        <div className={clsx("formula-block rounded-2xl bg-white/85 px-3 py-3", className)}>
          <div className="h-7 w-full rounded-xl bg-[rgba(20,20,20,0.07)] animate-pulse" />
        </div>
      );
    }
    return (
      <span
        className="inline-block h-4 rounded-md bg-[rgba(20,20,20,0.08)] animate-pulse align-middle"
        style={{ width: Math.max(44, Math.min(150, latex.length * 6)) }}
      />
    );
  }

  if (block) {
    return (
      <div className={clsx("formula-block overflow-x-auto rounded-2xl bg-white/85 px-3 py-2.5", className)}>
        <span className="inline-block min-w-full text-center" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    );
  }

  return <span className={clsx("formula-inline", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}
