import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  IconArrowLeft,
  IconBrandGithub,
  IconExternalLink,
  IconPlayerPlay,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/components/ProjectCard";
import projectsData from "@/data/projects.json";

const projects = projectsData.projects as Project[];

interface Params {
  slug: string;
}

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: "Charlotte Wu" };
  return {
    title: `${project.name} · Charlotte Wu`,
    description: project.description,
  };
}

const linkIconMap = {
  github: IconBrandGithub,
  globe: IconExternalLink,
  video: IconPlayerPlay,
} as const;

export default function ProjectPage({ params }: { params: Params }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const {
    slug,
    name,
    context,
    date,
    image,
    imageAlt,
    tags,
    links,
    details,
  } = project;

  const sections: {
    label: string;
    items: string[];
    kind: "paragraphs" | "steps" | "list";
  }[] = [];
  if (details?.description?.length)
    sections.push({
      label: "Description",
      items: details.description,
      kind: "paragraphs",
    });
  if (details?.howItWorks?.length)
    sections.push({
      label: "How it works",
      items: details.howItWorks,
      kind: "steps",
    });
  if (details?.features?.length)
    sections.push({ label: "Features", items: details.features, kind: "list" });
  if (details?.contributions?.length)
    sections.push({
      label: "My contributions",
      items: details.contributions,
      kind: "list",
    });
  if (details?.results?.length)
    sections.push({ label: "Results", items: details.results, kind: "list" });

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-6 sm:px-10">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-background">
        <div className="min-w-0 font-mono text-sm text-muted-foreground">
          <Link href="/" className="link text-[hsl(var(--highlight))]">
            ~
          </Link>
          <span className="mx-2 text-foreground/40">/</span>
          <Link href="/#projects" className="link">
            projects
          </Link>
          <span className="mx-2 text-foreground/40">/</span>
          <span className="text-[hsl(var(--highlight))]">{slug}</span>
          <span className="breadcrumb-cursor ml-1 inline-block text-[hsl(var(--highlight))]">
            _
          </span>
        </div>
      </header>

      <main className="pb-24 pt-8">
        {image && (
          <div className="overflow-hidden">
            <Image
              src={image}
              alt={imageAlt ?? ""}
              width={1960}
              height={1120}
              priority
              className="w-full object-cover"
            />
          </div>
        )}

        <h1 className="title mt-8 text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
          {name}
        </h1>

        {(context || date) && (
          <p className="mt-3 text-sm italic text-muted-foreground">
            {[context, date].filter(Boolean).join(" · ")}
          </p>
        )}

        {tags && tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        )}

        {links && links.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {links.map((l) => {
              const Icon = linkIconMap[l.icon] ?? IconExternalLink;
              const external = /^https?:\/\//.test(l.href);
              return (
                <Link
                  key={l.name}
                  href={l.href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[hsl(var(--muted-foreground))]/10 px-2.5 py-1.5 text-xs font-medium text-[hsl(var(--muted-foreground))] transition-all hover:-translate-y-0.5 hover:bg-[hsl(var(--muted-foreground))]/15"
                >
                  <Icon className="size-3.5" stroke={1.75} />
                  <span>{l.name}</span>
                </Link>
              );
            })}
          </div>
        )}

        {details?.note && (
          <p className="mt-4 text-xs italic text-muted-foreground">
            {details.note}
          </p>
        )}

        <div className="mt-14 flex flex-col gap-14">
          {sections.map((section, i) => (
            <section key={section.label}>
              <h2 className="section-label mb-5">
                {String(i + 1).padStart(2, "0")} — {section.label}
              </h2>
              {section.kind === "paragraphs" ? (
                <div className="space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
                  {section.items.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              ) : section.kind === "steps" ? (
                <ol className="ml-4 list-outside list-decimal space-y-2.5 text-sm leading-relaxed text-foreground/80 marker:font-mono marker:text-xs marker:text-muted-foreground sm:text-base">
                  {section.items.map((s, j) => (
                    <li key={j} className="pl-1">
                      {s}
                    </li>
                  ))}
                </ol>
              ) : (
                <ul className="ml-4 list-outside list-disc space-y-2.5 text-sm leading-relaxed text-foreground/80 marker:text-[hsl(var(--accent-soft))] sm:text-base">
                  {section.items.map((s, j) => (
                    <li key={j} className="pl-1">
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
