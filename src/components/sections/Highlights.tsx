import { highlights } from "@/data/site";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function Highlights() {
    return (
        <section className="border-y border-line bg-white py-20">
            <Container>
                <Eyebrow>Results from recent projects</Eyebrow>
                <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
                    {highlights.map((h, i) => (
                        <Reveal key={h.label} delay={i * 0.08} className="lg:px-8 lg:first:pl-0 lg:last:pr-0">
                            <div className="font-display text-5xl font-semibold tracking-tight text-ink lg:text-6xl">
                                {h.value}
                            </div>
                            <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">{h.label}</p>
                        </Reveal>
                    ))}
                </div>
            </Container>
        </section>
    );
}
