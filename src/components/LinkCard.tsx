"use client";

import type { LinkItem } from "@/lib/links";

type LinkCardProps = {
  link: LinkItem;
  count: number;
  onIncrement: (linkId: string) => void;
};

export default function LinkCard({ link, count, onIncrement }: LinkCardProps) {
  function handleClick() {
    onIncrement(link.id);
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId: link.id }),
    }).catch(() => {
      // click tracking is best-effort; don't block navigation on failure
    });
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white/60 bg-white/40 px-5 py-4 font-medium shadow-[0_4px_20px_-4px_rgba(120,70,30,0.15)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/55 hover:shadow-[0_8px_24px_-4px_rgba(120,70,30,0.2)] dark:border-white/10 dark:bg-white/5 dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.4)] dark:hover:bg-white/10"
    >
      <span>{link.label}</span>
      <span className="text-xs tabular-nums opacity-50">{count}회</span>
    </a>
  );
}
