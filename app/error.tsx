"use client";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="font-mono text-7xl font-semibold text-accent sm:text-8xl">500</p>
      <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">something went wrong.</h1>
      <p className="mt-3 max-w-md text-sm text-muted">An unexpected error occurred. Try again, or head back home.</p>
      {error.digest && <p className="mt-2 font-mono text-xs text-muted">ref: {error.digest}</p>}
      <div className="mt-8 flex gap-3">
        <button onClick={reset} className="btn btn-solid">try again</button>
        <Link href="/" className="btn">back home</Link>
      </div>
    </section>
  );
}