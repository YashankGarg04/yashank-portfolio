"use client";
import { useState } from "react";
import type { EducationItem, ExperienceItem } from "@/data/portfolio";

type Tab = "experience" | "education";

function Timeline({ children }: { children: React.ReactNode }) {
  return <ol className="relative ml-2 space-y-5 border-l border-border pl-6">{children}</ol>;
}
function Card({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative">
      <span className="absolute -left-[1.85rem] top-6 h-2.5 w-2.5 rounded-full border-2 border-bg bg-fg" aria-hidden />
      <div className="rounded-xl border border-border bg-card p-5 sm:p-6">{children}</div>
    </li>
  );
}
function Head({ title, sub, date }: { title: string; sub: string; date: string }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-muted">{sub}</p>
      </div>
      <p className="shrink-0 font-mono text-xs text-muted">{date}</p>
    </div>
  );
}

export default function ExperienceEducationTabs({
  experience, education,
}: { experience: ExperienceItem[]; education: EducationItem[] }) {
  const [tab, setTab] = useState<Tab>("experience");
  const tabs: Tab[] = ["experience", "education"];

  return (
    <div>
      <div role="tablist" className="mb-8 inline-flex rounded-full border border-border bg-card p-1">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={[
              "rounded-full px-5 py-1.5 text-sm font-medium capitalize transition",
              tab === t ? "bg-fg text-bg" : "text-muted hover:text-fg",
            ].join(" ")}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "experience" ? (
        experience.length ? (
          <Timeline>
            {experience.map((e) => (
              <Card key={e.id}>
                <Head
                  title={e.role}
                  sub={[e.company, e.location].filter(Boolean).join(" · ")}
                  date={[e.start, e.end].filter(Boolean).join(" – ")}
                />
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-fg/80">
                  {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
                {!!e.tech?.length && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {e.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                  </div>
                )}
              </Card>
            ))}
          </Timeline>
        ) : <p className="text-sm text-muted">Coming soon.</p>
      ) : education.length ? (
        <Timeline>
          {education.map((e) => (
            <Card key={e.id}>
              <Head
                title={e.degree}
                sub={[e.institution, e.location].filter(Boolean).join(" · ")}
                date={[e.start, e.end].filter(Boolean).join(" – ")}
              />
              {e.grade && <p className="mt-2 text-sm text-fg/80">{e.grade}</p>}
              {!!e.highlights?.length && (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-fg/80">
                  {e.highlights.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              )}
              {!!e.coursework?.length && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {e.coursework.map((c) => <span key={c} className="chip">{c}</span>)}
                </div>
              )}
            </Card>
          ))}
        </Timeline>
      ) : <p className="text-sm text-muted">Coming soon.</p>}
    </div>
  );
}