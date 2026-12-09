"use client";
import { useState } from "react";
import Image from "next/image";

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "YG";
}

export default function Portrait({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-[2rem] border border-border bg-card ring-1 ring-slate-200 dark:ring-white/10">
      {failed ? (
        <div className="flex h-full w-full items-center justify-center" role="img" aria-label={name}>
          <span className="font-serif text-7xl font-semibold text-muted">{initials(name)}</span>
        </div>
      ) : (
        <Image
          src={src}
          alt={name}
          fill
          priority
          sizes="(min-width: 768px) 384px, 90vw"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}