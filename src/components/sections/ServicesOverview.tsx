import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/site";
import { Container, SectionHeading, ButtonLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesOverview() {
    return (
        <section className="bg-paper py-24 lg:py-32">
            <Container>
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <SectionHeading
                        eyebrow="What we do"
                        title="One team for your whole product, from interface to infrastructure"
                        description="Bring us in for a single service or the entire lifecycle. Either way you work with the same senior engineers throughout."
                    />
                    <ButtonLink href="/services" variant="outline" className="shrink-0">
                        All services
                    </ButtonLink>
                </div>

                <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, i) => (
                        <Reveal key={service.id} delay={(i % 3) * 0.08}>
                            <Link
                                href={`/services#${service.id}`}
                                className="group relative flex h-full flex-col rounded-3xl border border-line bg-white p-8 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_50px_-20px_rgba(47,102,246,0.35)]"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                                        <service.icon className="h-6 w-6" />
                                    </div>
                                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                                </div>
                                <h3 className="mt-8 font-display text-xl font-semibold text-ink">{service.title}</h3>
                                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{service.short}</p>
                                <div className="mt-6 flex flex-wrap gap-1.5">
                                    {service.stack.slice(0, 4).map((t) => (
                                        <span key={t} className="rounded-full bg-paper px-2.5 py-1 text-xs font-medium text-ink/70">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-6 flex items-center gap-1 text-sm font-semibold text-primary">
                                    Learn more
                                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </div>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    );
}
