import { Check } from "lucide-react";
import { engagementModels } from "@/data/site";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export function EngagementModels() {
    return (
        <section className="bg-paper py-24 lg:py-32">
            <Container>
                <SectionHeading
                    align="center"
                    eyebrow="Ways to work together"
                    title="Pick the engagement that fits your stage"
                    description="Not sure which is right? We'll recommend one during the discovery call — and you can switch as your needs change."
                />
                <div className="mt-16 grid gap-4 lg:grid-cols-3">
                    {engagementModels.map((m) => (
                        <div
                            key={m.title}
                            className={cn(
                                "relative flex flex-col rounded-3xl border p-8 lg:p-10",
                                m.featured ? "border-ink bg-ink text-white" : "border-line bg-white"
                            )}
                        >
                            {m.featured && (
                                <span className="absolute top-8 right-8 rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink">
                                    Most popular
                                </span>
                            )}
                            <span className={cn("font-mono text-xs uppercase tracking-[0.15em]", m.featured ? "text-white/50" : "text-muted-foreground")}>
                                {m.bestFor}
                            </span>
                            <h3 className={cn("mt-4 font-display text-2xl font-semibold", m.featured ? "text-white" : "text-ink")}>
                                {m.title}
                            </h3>
                            <p className={cn("mt-3 leading-relaxed", m.featured ? "text-white/65" : "text-muted-foreground")}>
                                {m.description}
                            </p>
                            <ul className="mt-8 space-y-3">
                                {m.points.map((p) => (
                                    <li key={p} className="flex items-center gap-3 text-sm">
                                        <span
                                            className={cn(
                                                "flex h-5 w-5 items-center justify-center rounded-full",
                                                m.featured ? "bg-lime text-ink" : "bg-primary/10 text-primary"
                                            )}
                                        >
                                            <Check className="h-3 w-3" strokeWidth={3} />
                                        </span>
                                        <span className={m.featured ? "text-white/85" : "text-ink/80"}>{p}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
