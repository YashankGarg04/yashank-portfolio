import Portrait from "./Portrait";
import { FileText, Github, Linkedin, Mail } from "lucide-react";
import type { Profile } from "@/data/portfolio";

export default function Hero({ profile }: { profile: Profile }) {
  const { socials } = profile;
  const icons = [
    { href: socials.github, label: "GitHub", Icon: Github, external: true },
    { href: socials.linkedin, label: "LinkedIn", Icon: Linkedin, external: true },
    { href: socials.email ? `mailto:${socials.email}` : "", label: "Email", Icon: Mail, external: false },
  ].filter((i) => i.href);

  return (
    <section className="container-page grid items-center gap-10 py-12 sm:py-20 md:grid-cols-[1.2fr_1fr] md:gap-14">
      <div>
        <h1 className="font-serif text-5xl font-semibold lowercase leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          {profile.headline}
        </h1>
        <p className="mt-4 text-lg text-muted sm:text-xl">{profile.subtitle}</p>
        {profile.tagline && <p className="mt-2 font-mono text-xs text-muted">{profile.tagline}</p>}
        <div className="mt-6 space-y-3 leading-relaxed text-fg/80">
          {profile.bio.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={socials.resume} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
            <FileText className="h-4 w-4" /> Resume
          </a>
          {icons.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="rounded-full border border-border p-2.5 text-muted transition hover:border-fg hover:text-fg"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

    <Portrait src={profile.portrait} name={profile.name} />
    </section>
  );
}