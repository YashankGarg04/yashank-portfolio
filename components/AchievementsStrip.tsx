import { Trophy } from "lucide-react";
import type { Achievement } from "@/data/portfolio";

export default function AchievementsStrip({ items }: { items: Achievement[] }) {
  return (
    <section className="container-page pb-8" aria-labelledby="achievements-h">
      <h2 id="achievements-h" className="mb-3 font-mono text-xs uppercase tracking-wider text-muted">
        Achievements
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => {
          const body = (
            <>
              <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <div className="min-w-0">
                <p className="text-sm font-medium leading-snug">{a.title}</p>
                {a.detail && <p className="mt-0.5 line-clamp-2 text-xs text-muted">{a.detail}</p>}
                {a.date && <p className="mt-1 font-mono text-[11px] text-muted">{a.date}</p>}
              </div>
            </>
          );
          const cls = "flex gap-3 rounded-xl border border-border bg-card p-4 transition";
          return (
            <li key={a.id}>
              {a.url ? (
                <a href={a.url} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-fg/40`}>{body}</a>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}