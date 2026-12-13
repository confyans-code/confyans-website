import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, TrendingUp } from "lucide-react";
import { portfolioProjects, getProjectById } from "@/data/portfolio-data";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/CTA";

interface PageProps {
    params: Promise<{
        id: string;
    }>;
}

export async function generateStaticParams() {
    return portfolioProjects.map((project) => ({
        id: project.id.toString(),
    }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { id } = await params;
    const project = getProjectById(parseInt(id));

    if (!project) {
        return { title: "Project Not Found" };
    }

    return {
        title: `${project.title} — Case Study`,
        description: project.description,
    };
}

export default async function ProjectDetailPage({ params }: PageProps) {
    const { id } = await params;
    const project = getProjectById(parseInt(id));

    if (!project) {
        notFound();
    }

    const currentIndex = portfolioProjects.findIndex((p) => p.id === project.id);
    const previousProject = currentIndex > 0 ? portfolioProjects[currentIndex - 1] : null;
    const nextProject = currentIndex < portfolioProjects.length - 1 ? portfolioProjects[currentIndex + 1] : null;

    const meta = [
        { label: "Client", value: project.client },
        { label: "Industry", value: project.category },
        { label: "Duration", value: project.duration },
        { label: "Team", value: project.teamSize },
    ].filter((m) => m.value);

    return (
        <>
            {/* Hero */}
            <section className="relative overflow-hidden bg-ink pt-36 lg:pt-44">
                <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
                <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]" />
                <Container className="relative">
                    <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-2 text-sm font-medium text-white/60 transition-colors hover:text-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        All case studies
                    </Link>
                    <div className="mt-8">
                        <Eyebrow dark>{project.category}</Eyebrow>
                        <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
                            {project.title}
                        </h1>
                        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">{project.description}</p>
                    </div>

                    <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
                        {meta.map((m) => (
                            <div key={m.label} className="bg-ink p-5">
                                <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/45">{m.label}</dt>
                                <dd className="mt-1 font-medium text-white">{m.value}</dd>
                            </div>
                        ))}
                    </dl>

                    <div className="relative mt-12 aspect-[16/8] overflow-hidden rounded-t-[2rem] border border-b-0 border-white/10">
                        <Image src={project.image} alt={project.title} fill sizes="100vw" className="object-cover" priority />
                    </div>
                </Container>
            </section>

            {/* Results */}
            <section className="bg-white py-20">
                <Container>
                    <Eyebrow>Results</Eyebrow>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {project.results.map((r, i) => (
                            <Reveal key={r} delay={i * 0.06}>
                                <div className="flex h-full flex-col justify-between gap-6 rounded-3xl bg-paper p-6">
                                    <TrendingUp className="h-5 w-5 text-primary" />
                                    <p className="font-display text-lg leading-snug font-medium text-ink">{r}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Story */}
            <section className="bg-white pb-24">
                <Container className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-24">
                    <aside className="lg:sticky lg:top-32 lg:self-start">
                        <Eyebrow>Technologies</Eyebrow>
                        <div className="mt-6 space-y-6">
                            {project.techStack.map((stack) => (
                                <div key={stack.category}>
                                    <h3 className="text-sm font-semibold text-ink">{stack.category}</h3>
                                    <div className="mt-2 flex flex-wrap gap-1.5">
                                        {stack.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-ink/75"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </aside>

                    <div className="space-y-16">
                        {[
                            { label: "Overview", body: project.fullDescription },
                            { label: "The challenge", body: project.challenge },
                            { label: "Our solution", body: project.solution },
                        ].map((block, i) => (
                            <Reveal key={block.label}>
                                <div className="border-t border-line pt-8">
                                    <div className="flex items-baseline gap-4">
                                        <span className="font-mono text-sm text-primary">0{i + 1}</span>
                                        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">{block.label}</h2>
                                    </div>
                                    <p className="mt-6 text-lg leading-relaxed text-pretty text-muted-foreground">{block.body}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Prev / next */}
            <section className="border-t border-line bg-paper">
                <Container className="grid sm:grid-cols-2">
                    {previousProject ? (
                        <Link
                            href={`/portfolio/${previousProject.id}`}
                            className="group flex items-center gap-4 border-line py-10 sm:border-r sm:pr-8"
                        >
                            <ArrowLeft className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-x-1 group-hover:text-primary" />
                            <div>
                                <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Previous</div>
                                <div className="mt-1 font-display text-xl font-semibold text-ink group-hover:text-primary">
                                    {previousProject.title}
                                </div>
                            </div>
                        </Link>
                    ) : (
                        <div className="hidden sm:block sm:border-r sm:border-line" />
                    )}
                    {nextProject ? (
                        <Link
                            href={`/portfolio/${nextProject.id}`}
                            className="group flex items-center justify-end gap-4 border-t border-line py-10 text-right sm:border-t-0 sm:pl-8"
                        >
                            <div>
                                <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">Next</div>
                                <div className="mt-1 font-display text-xl font-semibold text-ink group-hover:text-primary">
                                    {nextProject.title}
                                </div>
                            </div>
                            <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                        </Link>
                    ) : (
                        <div />
                    )}
                </Container>
            </section>

            <CTA title="Ready to start your project?" />
        </>
    );
}
