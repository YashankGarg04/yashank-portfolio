import Link from "next/link";

export default function Section({
  id, title, action, children,
}: {
  id?: string;
  title: string;
  action?: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="container-page scroll-mt-20 py-12 sm:py-16">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {action && (
          <Link href={action.href} className="text-sm text-muted transition hover:text-fg">
            {action.label} →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}