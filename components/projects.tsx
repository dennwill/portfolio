"use client";

import { useState } from "react";
import type { IconType } from "react-icons";
import { FaGithub } from "react-icons/fa";
import { LuExternalLink } from "react-icons/lu";
import { FaGlobe } from "react-icons/fa6";
import Image from "next/image";
import { Briefcase, Heart, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import Reveal from "./reveal";

const categories = {
  commercial: { label: "Commercial", tone: "text-coral" },
  personal: { label: "Personal", tone: "text-lavender" },
  university: { label: "University", tone: "text-sage" },
} as const;

type Category = keyof typeof categories;

type Project = {
  name: string;
  description: string;
  image: { src: string; alt: string };
  category: Category;
  highlight?: { label: string; icon?: LucideIcon };
  featured?: boolean;
  year?: string;
  stack: string[];
  links: { label: string; href: string; icon: IconType }[];
  note?: string;
};

const projects: Project[] = [
  {
    name: "Transporindo",
    description:
      "A CMS-powered, bilingual, and smoothly-animated SPA (Single-page Application) logistics website that I made for my freelancing work.",
    image: { src: "/optimized/transporindo_new.webp", alt: "Transporindo Home Page" },
    category: "commercial",
    year: "2025",
    stack: ["Next.js", "TypeScript", "Sanity", "Tailwind CSS", "Framer Motion"],
    links: [{ label: "visit website", href: "https://www.transporindo.id", icon: FaGlobe }],
    note: "Repository is private",
  },
  {
    name: "Moda Holdings",
    description:
      "The marketing website for Moda Holdings, an Indonesian tugboat and marine logistics company, aimed at industrial buyers such as ports, mining and oil & gas. Built with a team of three, it covers the company's services, fleet technology, about page and careers. I built its admin panel on my own, which lets staff edit content, manage job listings and handle enquiries.",
    image: { src: "/optimized/moda-holdings.webp", alt: "Moda Holdings website on desktop, tablet and laptop" },
    category: "commercial",
    year: "2026",
    highlight: { label: "Latest client work", icon: Briefcase },
    featured: true,
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: [{ label: "visit website", href: "https://moda-holding.com/", icon: FaGlobe }],
    note: "Repository is private",
  },
  {
    name: "tudo",
    description:
      "A small Electron desktop widget for Windows that stays on top of other windows and shows your tasks on a board with To-do, Doing, On Hold and Done columns. It also has a calendar view for tasks and events, reminders, nine themes, and sync with its web and Android versions.",
    image: { src: "/optimized/tudo.webp", alt: "tudo task board and calendar widget" },
    category: "personal",
    highlight: { label: "Personal favorite", icon: Heart },
    featured: true,
    year: "2026",
    stack: ["Electron 32", "JavaScript", "HTML", "CSS"],
    links: [{ label: "go to github", href: "https://github.com/dennwill/tudo", icon: FaGithub }],
  },
  {
    name: "AI Capsule",
    description:
      'A personal library for saving, reviewing and managing useful AI prompts. Each prompt is stored as a "capsule" with its project, version, category, a summary of the response, a usefulness rating and reviewed/improved flags.',
    image: { src: "/optimized/ai-capsule.webp", alt: "AI Capsule prompt library dashboard and capsule editor" },
    category: "university",
    year: "2026",
    stack: ["React", "Express", "SQLite", "GitHub OAuth 2.0"],
    links: [{ label: "github", href: "https://github.com/dennwill/ai-capsule", icon: FaGithub }],
  },
  {
    name: "Patungan",
    description: "A stateless and modern split-billing web app that allows users to split the receipt with ease.",
    image: { src: "/optimized/patungan.webp", alt: "Patungan Screenshot" },
    category: "personal",
    year: "2026",
    stack: ["Vue", "Pinia", "Vite", "Tailwind CSS"],
    links: [
      { label: "github", href: "https://github.com/dennwill/patungan", icon: FaGithub },
      { label: "visit website", href: "https://patungan.cc", icon: FaGlobe },
    ],
  },
  {
    name: "STEMM",
    description:
      "A mobile app for running hands-on science and engineering challenges with student teams. Work through guided activities and climb a shared leaderboard.",
    image: { src: "/optimized/STEMM.webp", alt: "STEMM Screenshot" },
    category: "university",
    year: "2026",
    stack: ["Expo", "React Native", "TypeScript", "Firebase"],
    links: [{ label: "github", href: "https://github.com/dennwill/STEMM", icon: FaGithub }],
  },
  {
    name: "Suspicious Link Generator",
    description: "A website to generate sketchy-looking URLs quick. Made just for fun!",
    image: { src: "/optimized/suspicious_link_generator.webp", alt: "Suspicious Link Generator Screenshot" },
    category: "personal",
    year: "2026",
    stack: ["Vue", "CSS"],
    links: [{ label: "github", href: "https://github.com/dennwill/suspicious-link-generator", icon: FaGithub }],
  },
  {
    name: "Docking Tracker",
    description: "A Next.js web application that tracks vessels which are currently docking.",
    image: { src: "/optimized/docking_tracker_new.webp", alt: "Docking Tracker Web App" },
    category: "commercial",
    year: "2025",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    links: [{ label: "github", href: "https://github.com/dennwill/docking-tracker", icon: FaGithub }],
  },
  {
    name: "Genomic Visualization Dashboard",
    description:
      "A university project where my groupmates and I developed a genomic dashboard for feature extraction, interactive genome browser, sequence composition and statistics",
    image: { src: "/optimized/genome_visualizer_new.webp", alt: "Genomic Dashboard" },
    category: "university",
    year: "2025",
    stack: ["Next.js", "Flask"],
    links: [
      { label: "github", href: "https://github.com/bunleaps/genomic-visualization-dashboard", icon: FaGithub },
    ],
  },
];

const INITIAL_ROWS = 6;

type Filter = "all" | Category;
const filters: Filter[] = ["all", "commercial", "personal", "university"];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);

  // newest first, same-year projects keep their array order
  const visible = projects
    .filter((p) => filter === "all" || p.category === filter)
    .sort((a, b) => Number(b.year ?? 0) - Number(a.year ?? 0));
  const showFeatured = filter === "all";
  const featured = showFeatured ? visible.filter((p) => p.featured) : [];
  const rest = showFeatured ? visible.filter((p) => !p.featured) : visible;
  const rows = expanded ? rest : rest.slice(0, INITIAL_ROWS);

  const count = (f: Filter) => projects.filter((p) => f === "all" || p.category === f).length;

  return (
    <section id="projects" className="px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-[1290px]">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] tracking-[-0.01em]">my projects</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed md:text-lg">
              Throughout my three years of higher-level study, these are some of the projects I have worked on:
            </p>
          </div>

          <div role="group" aria-label="Filter projects" className="-mx-4 flex overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "shrink-0 cursor-pointer border-b px-4 pb-3 text-base transition-colors duration-150 first:pl-0",
                  filter === f
                    ? "border-primary text-foreground"
                    : "border-border text-muted-foreground hover:text-foreground",
                )}
              >
                {f}
                <span className="ml-1.5 text-xs text-muted-foreground tabular-nums">{count(f)}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* remount on tab change to replay the entrance animation */}
        <div key={filter}>
          {featured.length > 0 && (
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {featured.map((project, i) => (
                <Reveal key={project.name} index={i} step={0.12} className="h-full">
                  <FeaturedCard project={project} />
                </Reveal>
              ))}
            </div>
          )}

          {rest.length > 0 && (
            <div className={featured.length > 0 ? "mt-20" : "mt-12"}>
              {featured.length > 0 && <h3 className="mb-6 text-2xl">more projects</h3>}
              <ProjectIndex projects={rows} />

              {rest.length > INITIAL_ROWS && (
                <div className="mt-8 flex justify-center">
                  <Button variant="outline" onClick={() => setExpanded((e) => !e)}>
                    {expanded ? "show fewer" : `show all ${rest.length} projects`}
                  </Button>
                </div>
              )}
            </div>
          )}

          {visible.length === 0 && <p className="mt-12">Nothing here yet.</p>}
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  const { name, description, image, category, highlight, year, stack, links, note } = project;
  const cat = categories[category];

  return (
    <article className="flex h-full flex-col rounded-[1.25rem] border border-hairline bg-card p-3 transition-colors duration-150 hover:border-line-strong md:rounded-[2rem] md:p-4">
      <div className="relative aspect-[7/4] overflow-hidden rounded-[0.875rem] border border-hairline md:rounded-[1.375rem]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1290px) 620px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
        <p className={cn("mb-2 flex items-center gap-1.5 text-sm font-medium", cat.tone)}>
          {highlight?.icon && <highlight.icon aria-hidden="true" className="size-3.5" strokeWidth={2.25} />}
          {highlight?.label ?? `${cat.label} project`}
          {year && <span className="text-muted-foreground"> · {year}</span>}
        </p>
        <h3 className="text-[clamp(1.75rem,2.6vw,2.25rem)] tracking-[-0.01em]">{name}</h3>
        <p className="mt-3 max-w-xl text-base leading-relaxed">{description}</p>

        <dl className="mt-6 grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-hairline pt-4 text-sm leading-relaxed">
          <dt>Stack</dt>
          <dd className="text-foreground">{stack.join(", ")}</dd>
        </dl>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          {links.map(({ label, href, icon: Icon }) => (
            <Button key={href} asChild variant="outline" size="sm">
              <a href={href} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" />
                {label}
                <LuExternalLink aria-hidden="true" />
              </a>
            </Button>
          ))}
          {note && <span className="text-xs text-muted-foreground">{note}</span>}
        </div>
      </div>
    </article>
  );
}

// thumbnail | project | about | stack | links
const rowGrid = "lg:grid-cols-[9rem_minmax(0,1.1fr)_minmax(0,1.7fr)_minmax(0,1fr)_9rem]";

function ProjectIndex({ projects }: { projects: Project[] }) {
  return (
    <div>
      <div className={cn("hidden gap-6 border-b border-border pb-3 text-sm lg:grid", rowGrid)}>
        <span aria-hidden="true" />
        <span>Project</span>
        <span>About</span>
        <span>Stack</span>
        <span className="sr-only">Links</span>
      </div>

      <ul className="border-t border-border lg:border-t-0">
        {projects.map((project, i) => {
          const cat = categories[project.category];
          // rows added by "show all" animate straight away, stagger restarting at 0
          const revealedByShowAll = i >= INITIAL_ROWS;
          return (
            <li key={project.name} className="group border-b border-border">
              <Reveal
                index={revealedByShowAll ? i - INITIAL_ROWS : i}
                step={0.07}
                immediate={revealedByShowAll}
                className={cn(
                  "grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-5 gap-y-3 py-5 sm:grid-cols-[8rem_minmax(0,1fr)] lg:gap-x-6 lg:py-6",
                  rowGrid,
                )}
              >
                <div className="relative aspect-[7/4] overflow-hidden rounded-[0.625rem] border border-hairline bg-card">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    fill
                    sizes="(min-width: 640px) 144px, 104px"
                    className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                </div>

                <div>
                  <p className={cn("text-sm", cat.tone)}>
                    {cat.label}
                    {project.year && <span className="text-muted-foreground"> · {project.year}</span>}
                  </p>
                  <h4 className="mt-1 font-display text-xl text-foreground lg:text-2xl">{project.name}</h4>
                </div>

                <p className="col-span-2 text-sm leading-relaxed lg:col-span-1 lg:line-clamp-3">
                  {project.description}
                </p>
                <p className="col-span-2 text-sm text-foreground/85 lg:col-span-1">{project.stack.join(", ")}</p>

                <div className="col-span-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 lg:col-span-1 lg:flex-col lg:items-end">
                  {project.links.map(({ label, href, icon: Icon }) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm whitespace-nowrap text-foreground transition-colors duration-150 hover:text-coral"
                    >
                      <Icon aria-hidden="true" className="size-3.5" />
                      {label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                  {project.note && <span className="text-xs text-muted-foreground">{project.note}</span>}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
