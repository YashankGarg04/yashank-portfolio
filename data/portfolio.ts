import raw from "./portfolio-content.json";

/* ───────── Types ───────── */
export type SkillCategory = "languages" | "ai-ml" | "systems-backend" | "web-tools";

export const SKILL_CATEGORY_LABELS: Record<SkillCategory, string> = {
  languages: "Languages",
  "ai-ml": "AI/ML",
  "systems-backend": "Systems/Backend",
  "web-tools": "Web/Tools",
};

export interface SocialLinks { github: string; linkedin: string; email: string; resume: string }
export interface ContactInfo extends SocialLinks { location?: string }
export interface Recruiting { status?: string; openTo: string[]; note?: string }
export interface Achievement { id: string; title: string; detail?: string; date?: string; url?: string }

export interface Profile {
  name: string; headline: string; subtitle: string; tagline?: string; bio: string[];
  location?: string; portrait: string; socials: SocialLinks; siteUrl: string;
}
export interface ExperienceItem {
  id: string; role: string; company: string; location?: string; start: string; end: string;
  bullets: string[]; tech?: string[]; url?: string;
}
export interface EducationItem {
  id: string; degree: string; institution: string; location?: string; start: string; end: string;
  grade?: string; highlights?: string[]; coursework?: string[];
}
export interface Skill { id: string; name: string; category: SkillCategory; icon: string; primary?: boolean }
export interface FlagshipProject {
  slug: string; title: string; tagline: string; description: string; tech: string[];
  repo?: string; demo?: string; image?: string; repoName?: string; order: number;
}
export interface Portfolio {
  profile: Profile;
  contact: ContactInfo;
  recruiting: Recruiting;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: Skill[];
  projects: FlagshipProject[];
  achievements: Achievement[];
  github: { username: string; excludeRepos: string[] };
}

/** data/knowledge.json schema (chatbot KB) */
export interface KnowledgeEntry { id: string; title: string; tags: string[]; content: string; core?: boolean }
export interface KnowledgeBase { version: number; entries: KnowledgeEntry[] }

/* ───────── Defensive normalizer for data/portfolio-content.json ───────── */
type R = Record<string, unknown>;
const isObj = (v: unknown): v is R => !!v && typeof v === "object" && !Array.isArray(v);
const str = (v: unknown): string =>
  typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "";
const strs = (v: unknown): string[] =>
  Array.isArray(v) ? v.map(str).filter(Boolean) : str(v) ? [str(v)] : [];
const first = (o: R, ...keys: string[]): unknown => {
  for (const k of keys) if (o[k] != null && o[k] !== "") return o[k];
  return undefined;
};
const list = (v: unknown): R[] => (Array.isArray(v) ? v.filter(isObj) : []);
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const opt = (s: string) => s || undefined;

const GITHUB_USERNAME = "YashankGarg04";
const PRIMARY_RE = /^(python|c\+\+|cpp|c\/c\+\+|pytorch|hugging ?face|fastapi)$/i;
const TOOLS_RE = /^(git|github|google colab|colab|docker|vercel|figma|jupyter|linux)$/i;

function url(v: unknown, prefix = ""): string {
  const s = str(v);
  if (!s) return "";
  if (/^(https?:|mailto:|\/)/i.test(s)) return s;
  if (/^(www\.|linkedin\.com|github\.com)/i.test(s)) return `https://${s}`;
  return prefix + s.replace(/^@/, "");
}

function dates(o: R): [string, string] {
  let start = str(first(o, "start", "startDate", "from"));
  let end = str(first(o, "end", "endDate", "to"));
  const period = str(first(o, "period", "duration", "dates", "date", "years"));
  if (period && (!start || !end)) {
    const [a, b] = period.split(/\s*(?:–|—|\s-\s|-|\bto\b)\s*/i);
    start = start || a || "";
    end = end || b || "";
  }
  if (o.current === true) end = "Present";
  return [start, end];
}

function category(s: string): SkillCategory {
  const c = s.toLowerCase().replace(/[_-]+/g, " ");
  if (/lang/.test(c)) return "languages";
  if (/\bai\b|\bml\b|\bnlp\b|machine|learning|deep|data|eval/.test(c)) return "ai-ml";
  if (/system|backend|embedded|infra|devops|database|\bos\b/.test(c)) return "systems-backend";
  return "web-tools";
}

function normSkills(v: unknown): Skill[] {
  const out = new Map<string, Skill>();
  const push = (x: unknown, cat = "") => {
    const o: R = isObj(x) ? x : { name: x };
    const name = str(first(o, "name", "label", "skill"));
    if (!name) return;
    const id = slugify(name);
    if (out.has(id)) return; // first category wins (e.g. SQL stays under Languages)
    out.set(id, {
      id,
      name,
      category: TOOLS_RE.test(name) ? "web-tools" : category(str(first(o, "category", "group")) || cat),
      icon: str(first(o, "icon", "iconKey")) || name,
      primary: typeof o.primary === "boolean" ? o.primary : PRIMARY_RE.test(name),
    });
  };
  if (Array.isArray(v)) v.forEach((x) => push(x));
  else if (isObj(v)) {
    for (const [cat, items] of Object.entries(v)) if (Array.isArray(items)) items.forEach((x) => push(x, cat));
  }
  return [...out.values()];
}

function normRecruiting(v: unknown): Recruiting {
  if (typeof v === "string") return { openTo: [], note: opt(v.trim()) };
  if (Array.isArray(v)) return { openTo: strs(v) };
  if (!isObj(v)) return { openTo: [] };
  return {
    status: opt(str(first(v, "status", "availability", "headline", "label"))),
    openTo: strs(first(v, "openTo", "open_to", "roles", "lookingFor", "looking_for", "interests")),
    note: opt(str(first(v, "note", "message", "summary", "pitch", "description"))),
  };
}

function siteUrl(v: string): string {
  const env = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "";
  const s = v && !/TODO/i.test(v) ? v : env;
  if (!s) return "http://localhost:3000";
  return /^https?:\/\//.test(s) ? s : `https://${s}`;
}

function normalize(input: unknown): Portfolio {
  const r: R = isObj(input) ? input : {};
  const p: R = isObj(r.profile) ? r.profile : isObj(r.hero) ? r.hero : r;
  const c: R = { ...p, ...(isObj(r.socials) ? r.socials : {}), ...(isObj(r.contact) ? r.contact : {}) };

  const contact: ContactInfo = {
    email: str(first(c, "email")).replace(/^mailto:/i, ""),
    linkedin: url(first(c, "linkedin", "linkedIn"), "https://linkedin.com/in/"),
    github: url(first(c, "github"), "https://github.com/") || `https://github.com/${GITHUB_USERNAME}`,
    resume: str(first(c, "resume", "resumeUrl", "cv")) || "/resume.pdf",
    location: opt(str(first(c, "location"))),
  };

  const portraitRaw = str(first(p, "portrait", "photo", "image", "avatar"));
  const bioRaw = first(p, "bio", "about", "summary") ?? r.bio ?? r.about;

  const profile: Profile = {
    name: str(first(p, "name", "fullName")) || "Yashank Garg",
    headline: "hi, yashank here.",
    subtitle: str(p.headline) || str(first(p, "subtitle", "tagline", "title", "role")),
    tagline: opt(str(p.subtitle)),
    bio: strs(bioRaw).flatMap((s) => s.split(/\n{2,}/)).filter(Boolean),
    location: contact.location ?? opt(str(p.location)),
    portrait: portraitRaw.startsWith("/") ? portraitRaw : "/images/profile.jpg",
    socials: { github: contact.github, linkedin: contact.linkedin, email: contact.email, resume: contact.resume },
    siteUrl: siteUrl(str(first(p, "siteUrl", "site")) || str(r.siteUrl)),
  };

  const experience = list(r.experience).map<ExperienceItem>((o, i) => {
    const [start, end] = dates(o);
    const role = str(first(o, "role", "title", "position"));
    const desc = strs(o.description).filter((d) => !(d.length < 60 && role && d.toLowerCase().includes(role.toLowerCase())));
    return {
      id: str(o.id) || `exp-${i}`,
      role,
      company: [str(first(o, "company", "organization", "org")), str(o.type)].filter(Boolean).join(" · "),
      location: opt(str(o.location)),
      start, end,
      bullets: [...strs(first(o, "bullets", "highlights", "achievements", "responsibilities")), ...desc, ...strs(o.impact)],
      tech: strs(first(o, "tech", "stack", "technologies", "skills")),
      url: opt(str(first(o, "url", "link"))),
    };
  });

  const education = list(r.education).map<EducationItem>((o, i) => {
    const [start, end] = dates(o);
    const gradeRaw = str(first(o, "grade", "cgpa", "gpa", "score"));
    return {
      id: str(o.id) || `edu-${i}`,
      degree: [str(first(o, "degree", "title", "program")), str(o.field)].filter(Boolean).join(", "),
      institution: str(first(o, "institution", "school", "university", "college")),
      location: opt(str(o.location)),
      start, end,
      grade: gradeRaw ? `CGPA ${gradeRaw}` : undefined,
      highlights: [
        ...(str(o.specialization) ? [`Specialization: ${str(o.specialization)}`] : []),
        ...(str(o.status) ? [`Status: ${str(o.status)}`] : []),
        ...strs(first(o, "highlights", "bullets", "achievements")),
      ],
      coursework: strs(first(o, "coursework", "courses")),
    };
  });

  const projects = list(r.projects).map<FlagshipProject>((o, i) => {
    const title = str(first(o, "title", "name"));
    const repo = url(first(o, "repo", "github", "repoUrl", "repository", "code", "githubUrl"));
    const meta = [str(o.context), str(o.period)].filter(Boolean).join(" · ");
    const image = str(o.image);
    return {
      slug: str(o.slug) || str(o.id) || slugify(title) || `project-${i}`,
      title,
      tagline: str(first(o, "tagline", "subtitle", "oneLiner")) || meta,
      description: [str(first(o, "description", "details", "summary")), str(o.ownership)].filter(Boolean).join(" "),
      tech: strs(first(o, "tech", "stack", "technologies", "tags")),
      repo: opt(repo),
      demo: opt(url(first(o, "demo", "live", "liveUrl", "website"))),
      image: image.startsWith("/") ? image : undefined,
      repoName: str(o.repoName) || repo.match(/github\.com\/[^/]+\/([^/?#]+)/i)?.[1] || undefined,
      order: typeof o.order === "number" ? o.order : i,
    };
  });

  const achievements = (Array.isArray(r.achievements) ? r.achievements : [])
    .map<Achievement>((x, i) =>
      isObj(x)
        ? {
            id: str(x.id) || `ach-${i}`,
            title: str(first(x, "title", "name", "achievement")),
            detail:
              opt(str(first(x, "detail", "description", "summary"))) ??
              opt([str(x.event), str(x.level)].filter(Boolean).join(" · ")),
            date: opt(str(first(x, "date", "year"))),
            url: opt(str(first(x, "url", "link"))),
          }
        : { id: `ach-${i}`, title: str(x) }
    )
    .filter((a) => a.title);

  return {
    profile,
    contact,
    recruiting: r.recruiting
      ? normRecruiting(r.recruiting)
      : { status: opt(strs(p.work_preferences).join(" · ")), openTo: strs(p.target_roles) },
    experience, education,
    skills: normSkills(r.skills),
    projects, achievements,
    github: { username: GITHUB_USERNAME, excludeRepos: strs(isObj(r.github) ? r.github.excludeRepos : []) },
  };
}

export const portfolio: Portfolio = normalize(raw as unknown);