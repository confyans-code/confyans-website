"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioProjects } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

export function PortfolioGrid() {
    const categories = useMemo(
        () => ["All", ...Array.from(new Set(portfolioProjects.map((p) => p.category)))],
        []
    );
    const [active, setActive] = useState("All");
    const projects = active === "All" ? portfolioProjects : portfolioProjects.filter((p) => p.category === active);

    return (
        <>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
                {categories.map((c) => {
                    const count = c === "All" ? portfolioProjects.length : portfolioProjects.filter((p) => p.category === c).length;
                    return (
                        <button
                            key={c}
                            onClick={() => setActive(c)}
                            aria-pressed={active === c}
                            className={cn(
                                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                                active === c
                                    ? "border-ink bg-ink text-white"
                                    : "border-line bg-white text-muted-foreground hover:border-ink/30 hover:text-ink"
                            )}
                        >
                            {c} <span className="ml-1 opacity-50">{count}</span>
                        </button>
                    );
                })}
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
                {projects.map((project) => (
                    <Link
                        key={project.id}
                        href={`/portfolio/${project.id}`}
                        className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(7,11,24,0.35)]"
                    >
                        <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                sizes="(min-width: 768px) 50vw, 100vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <span className="absolute top-5 left-5 rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink backdrop-blur">
                                {project.category}
                            </span>
                        </div>
                        <div className="flex flex-1 flex-col p-8">
                            <div className="flex items-start justify-between gap-6">
                                <div>
                                    <h2 className="font-display text-2xl font-semibold text-ink">{project.title}</h2>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {project.client} · {project.duration}
                                    </p>
                                </div>
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                                    <ArrowUpRight className="h-4 w-4" />
                                </span>
                            </div>
                            <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>
                            <div className="mt-6 rounded-2xl bg-paper p-4">
                                <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Key result</div>
                                <div className="mt-1 font-medium text-ink">{project.results[0]}</div>
                            </div>
                            <div className="mt-6 flex flex-wrap gap-1.5">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-ink/70">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </>
    );
}
