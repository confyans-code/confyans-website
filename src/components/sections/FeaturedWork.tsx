import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { portfolioProjects } from "@/data/portfolio-data";
import { Container, SectionHeading, ButtonLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function FeaturedWork() {
    const featured = portfolioProjects.slice(0, 3);

    return (
        <section className="bg-white py-24 lg:py-32">
            <Container>
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <SectionHeading
                        eyebrow="Selected work"
                        title="Products we've designed, built and shipped"
                        description="A few recent projects across fintech, retail and healthcare — each with measurable results."
                    />
                    <ButtonLink href="/portfolio" variant="outline" className="shrink-0">
                        View all case studies
                    </ButtonLink>
                </div>

                <div className="mt-16 grid gap-6 lg:grid-cols-2">
                    {featured.map((project, i) => (
                        <Reveal key={project.id} delay={i * 0.08} className={i === 0 ? "lg:col-span-2" : ""}>
                            <Link
                                href={`/portfolio/${project.id}`}
                                className={`group grid h-full overflow-hidden rounded-3xl border border-line bg-paper transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(7,11,24,0.35)] ${
                                    i === 0 ? "lg:grid-cols-2" : ""
                                }`}
                            >
                                <div className={`relative overflow-hidden bg-ink ${i === 0 ? "aspect-[16/11] lg:aspect-auto lg:min-h-[420px]" : "aspect-[16/10]"}`}>
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 50vw, 100vw"}
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <div className="flex flex-col p-8 lg:p-10">
                                    <div className="flex items-center justify-between">
                                        <span className="font-mono text-xs uppercase tracking-[0.15em] text-primary">
                                            {project.category}
                                        </span>
                                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                                            <ArrowUpRight className="h-4 w-4" />
                                        </span>
                                    </div>
                                    <h3 className="mt-6 font-display text-2xl font-semibold text-ink lg:text-3xl">{project.title}</h3>
                                    <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>
                                    <ul className={`mt-auto grid gap-3 pt-8 ${i === 0 ? "sm:grid-cols-2" : ""}`}>
                                        {project.results.slice(0, i === 0 ? 4 : 2).map((r) => (
                                            <li key={r} className="flex items-start gap-2 text-sm text-ink/80">
                                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                                                {r}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    );
}
