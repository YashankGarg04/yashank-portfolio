import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="font-mono text-7xl font-semibold text-accent sm:text-8xl">404</p>
      <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">page not found.</h1>
      <p className="mt-3 max-w-md text-sm text-muted">That page doesn&rsquo;t exist or has moved.</p>
      <Link href="/" className="btn btn-solid mt-8">back home</Link>
    </section>
  );
}