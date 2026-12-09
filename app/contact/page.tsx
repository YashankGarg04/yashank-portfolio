import type { Metadata } from "next";
import { FileText, Github, Linkedin, Mail } from "lucide-react";
import Section from "@/components/Section";
import CopyEmail from "@/components/CopyEmail";
import { portfolio } from "@/data/portfolio";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const { socials } = portfolio.profile;
  const { recruiting } = portfolio;
  const links = [
    { label: "GitHub", href: socials.github, Icon: Github },
    { label: "LinkedIn", href: socials.linkedin, Icon: Linkedin },
    { label: "Resume", href: socials.resume, Icon: FileText },
  ].filter((l) => l.href);

  return (
    <Section title="Contact">
      <div className="mb-8 max-w-xl space-y-3">
        {recruiting.status && (
          <p className="flex items-center gap-2 font-mono text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-status" aria-hidden /> {recruiting.status}
          </p>
        )}
        <p className="text-fg/80">
          {recruiting.note || "Open to internships, collaborations, and interesting problems. Email is the fastest way to reach me."}
        </p>
        {recruiting.openTo.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {recruiting.openTo.map((o) => <span key={o} className="chip">{o}</span>)}
          </div>
        )}
      </div>

      {socials.email && (
        <div className="mb-4 flex flex-col gap-3 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
          <a href={`mailto:${socials.email}`} className="flex items-center gap-3 font-medium hover:text-accent">
            <Mail className="h-5 w-5 text-muted" /> {socials.email}
          </a>
          <CopyEmail email={socials.email} />
        </div>
      )}

      <ul className="grid gap-4 sm:grid-cols-3">
        {links.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 transition hover:border-fg/40"
            >
              <Icon className="h-5 w-5 text-muted" /> {label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}