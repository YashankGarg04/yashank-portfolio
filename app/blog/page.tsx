import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogPage() {
  const posts = await getAllPosts();
  return (
    <Section title="Blog">
      {posts.length ? (
        <ul className="divide-y divide-border border-y border-border">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block py-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h2 className="font-serif text-xl font-semibold transition group-hover:text-accent">{p.title}</h2>
                  <span className="font-mono text-xs text-muted">{formatDate(p.date)} · {p.readingTime} min</span>
                </div>
                {p.summary && <p className="mt-2 text-sm text-muted">{p.summary}</p>}
                {!!p.tags.length && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                  </div>
                )}
              </Link>
            </li>
          ))}
        </ul>
      ) : <p className="text-sm text-muted">No posts yet.</p>}
    </Section>
  );
}