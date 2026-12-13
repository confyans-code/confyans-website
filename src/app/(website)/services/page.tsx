import type { Metadata } from "next";
import { Check, Clock } from "lucide-react";
import { services } from "@/data/site";
import { Container, PageHero } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Process } from "@/components/sections/Process";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
    title: "Services",
    description:
        "Web development, mobile apps, cloud solutions, DevOps, quality assurance and data & AI services from Confyans — what we deliver, the tools we use and typical timelines.",
};

export default function ServicesPage() {
    return (
        <>
            <PageHero
                eyebrow="Services"
                title="Everything you need to design, build and run software"
                description="Six disciplines, one accountable team. Engage us for a focused piece of work or let us own the full lifecycle — strategy, design, engineering, infrastructure and support."
            >
                <nav className="mt-10 flex flex-wrap gap-2" aria-label="Services">
                    {services.map((s) => (
                        <a
                            key={s.id}
                            href={`#${s.id}`}
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 transition-colors hover:border-lime hover:text-white"
                        >
                            <s.icon className="h-4 w-4 text-lime" />
                            {s.title}
                        </a>
                    ))}
                </nav>
            </PageHero>

            <section className="bg-white py-12 lg:py-20">
                <Container>
                    {services.map((service, i) => (
                        <article
                            key={service.id}
                            id={service.id}
                            className="grid scroll-mt-28 gap-10 border-b border-line py-16 last:border-b-0 lg:grid-cols-[1fr_1.5fr] lg:gap-20"
                        >
                            <div className="lg:sticky lg:top-32 lg:self-start">
                                <span className="font-mono text-sm text-muted-foreground">0{i + 1} / 0{services.length}</span>
                                <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-ink text-lime">
                                    <service.icon className="h-7 w-7" />
                                </div>
                                <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-ink lg:text-4xl">
                                    {service.title}
                                </h2>
                                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm text-ink/80">
                                    <Clock className="h-4 w-4 text-primary" />
                                    Typical timeline: <span className="font-semibold text-ink">{service.timeline}</span>
                                </div>
                            </div>

                            <Reveal>
                                <p className="text-xl leading-relaxed text-pretty text-ink/80">{service.description}</p>

                                <div className="mt-10 grid gap-8 sm:grid-cols-2">
                                    <div>
                                        <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                                            What we deliver
                                        </h3>
                                        <ul className="mt-4 space-y-3">
                                            {service.deliverables.map((d) => (
                                                <li key={d} className="flex items-start gap-3 text-ink/85">
                                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                                        <Check className="h-3 w-3" strokeWidth={3} />
                                                    </span>
                                                    {d}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                                            What you can expect
                                        </h3>
                                        <ul className="mt-4 space-y-3">
                                            {service.outcomes.map((o) => (
                                                <li key={o} className="flex items-start gap-3 text-ink/85">
                                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                                                    {o}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div className="mt-10 rounded-2xl bg-paper p-6">
                                    <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                                        Tools & technologies
                                    </h3>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {service.stack.map((t) => (
                                            <span
                                                key={t}
                                                className="rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Reveal>
                        </article>
                    ))}
                </Container>
            </section>

            <Process id="process" />
            <EngagementModels />
            <FAQ />
            <CTA title="Not sure which service you need?" description="Describe the problem you're trying to solve. We'll recommend the right mix of services and give you a clear estimate — free, with no obligation." />
        </>
    );
}
