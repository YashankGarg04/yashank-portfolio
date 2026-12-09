import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { mdxComponents } from "@/components/MDXComponents";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <article className="container-page max-w-2xl py-12 sm:py-16">
      <Link href="/blog" className="text-sm text-muted transition hover:text-fg">← all posts</Link>
      <h1 className="mt-6 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">{post.title}</h1>
      <p className="mt-3 font-mono text-xs text-muted">{formatDate(post.date)} · {post.readingTime} min read</p>
      <div className="prose prose-neutral mt-10 max-w-2xl dark:prose-invert prose-headings:font-serif prose-a:text-accent prose-pre:border prose-pre:border-border">
        <MDXRemote
          source={post.content}
          components={mdxComponents}
          options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
        />
      </div>
    </article>
  );
}