import { processSteps } from "@/data/site";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function Process({ id }: { id?: string }) {
    return (
        <section id={id} className="relative scroll-mt-24 overflow-hidden bg-ink py-24 lg:py-32">
            <div className="absolute inset-0 bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
            <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[600px] rounded-full bg-primary/20 blur-[140px]" />
            <Container className="relative">
                <SectionHeading
                    dark
                    eyebrow="How we work"
                    title="A clear process with no surprises"
                    description="Every engagement follows the same proven path. You see working software early and often, and you always know what happens next."
                />

                <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-5">
                    {processSteps.map((step, i) => (
                        <li key={step.step} className="relative flex flex-col bg-ink p-7">
                            <Reveal delay={i * 0.08} className="flex h-full flex-col">
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-sm text-lime">{step.step}</span>
                                    <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[11px] text-white/50">
                                        {step.duration}
                                    </span>
                                </div>
                                <h3 className="mt-10 font-display text-2xl font-semibold text-white">{step.title}</h3>
                                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">{step.description}</p>
                                <div className="mt-8 border-t border-white/10 pt-4 text-xs text-white/45">
                                    You get: <span className="text-white/80">{step.output}</span>
                                </div>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </Container>
        </section>
    );
}
