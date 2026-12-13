import { industries, reasons } from "@/data/site";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function WhyUs() {
    return (
        <section className="bg-paper py-24 lg:py-32">
            <Container>
                <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
                    <div>
                        <SectionHeading
                            eyebrow="Why Confyans"
                            title="A partner that treats your product like its own"
                            description="We keep teams small and senior, communicate in the open, and write software that's easy to change long after we've shipped it."
                        />
                        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
                            {reasons.map((r, i) => (
                                <div key={r.title} className="bg-white p-7">
                                    <span className="font-mono text-xs text-primary">0{i + 1}</span>
                                    <h3 className="mt-4 font-display text-lg font-semibold text-ink">{r.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <SectionHeading
                            eyebrow="Industries"
                            title="Experience where it counts"
                            description="Domain knowledge shortens discovery and avoids costly mistakes. These are the sectors we know best."
                        />
                        <div className="mt-12 space-y-3">
                            {industries.map((ind, i) => (
                                <Reveal key={ind.name} delay={i * 0.05}>
                                    <div className="group flex items-center gap-5 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-primary/30">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink text-lime">
                                            <ind.icon className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h3 className="font-display font-semibold text-ink">{ind.name}</h3>
                                            <p className="text-sm text-muted-foreground">{ind.description}</p>
                                        </div>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
