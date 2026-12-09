"use client";
import { useState } from "react";
import { SKILL_CATEGORY_LABELS, type Skill, type SkillCategory } from "@/data/portfolio";
import { getIcon, hasIcon } from "@/lib/icons";

type Filter = "all" | SkillCategory;

export default function SkillsGrid({ skills }: { skills: Skill[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const cats = (Object.entries(SKILL_CATEGORY_LABELS) as [SkillCategory, string][]).filter(([k]) =>
    skills.some((s) => s.category === k)
  );
  const pills: [Filter, string][] = [["all", "All"], ...cats];

  const shown = filter === "all" ? skills : skills.filter((s) => s.category === filter);
  const tiles = shown.filter((s) => hasIcon(s.icon));
  const concepts = shown.filter((s) => !hasIcon(s.icon));

  if (!skills.length) return <p className="text-sm text-muted">Coming soon.</p>;

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {pills.map(([key, label]) => (
          <button
            key={key}
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
            className={[
              "rounded-full border px-3.5 py-1.5 text-sm transition-all duration-200",
              filter === key
                ? "border-accent bg-accent text-white"
                : "border-border text-muted hover:border-fg hover:text-fg",
            ].join(" ")}
          >
            {label}
          </button>
        ))}
      </div>

      {tiles.length > 0 && (
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {tiles.map((s) => {
            const Icon = getIcon(s.icon);
            return (
              <li
                key={s.id}
                title={s.primary ? `${s.name} (core)` : s.name}
                className={[
                  "relative flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border bg-card p-2 text-center transition-all duration-200 hover:-translate-y-0.5",
                  s.primary
                    ? "border-blue-500/60 shadow-[0_0_14px_rgba(59,130,246,0.16)]"
                    : "border-border hover:border-fg/40",
                ].join(" ")}
              >
                {s.primary && <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-[#3B82F6]" aria-hidden />}
                <Icon className="h-7 w-7 text-fg/75" />
                <span className="font-mono text-[11px] text-muted">{s.name}</span>
              </li>
            );
          })}
        </ul>
      )}

      {concepts.length > 0 && (
        <div className={tiles.length ? "mt-8" : ""}>
          <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted">Concepts &amp; methods</p>
          <ul className="flex flex-wrap gap-2">
            {concepts.map((s) => (
              <li key={s.id} className="chip">{s.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}