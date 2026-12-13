import { Plus } from "lucide-react";
import { faqs } from "@/data/site";
import { Container, SectionHeading, ButtonLink } from "@/components/ui/primitives";

export function FAQ() {
    return (
        <section className="bg-white py-24 lg:py-32">
            <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
                <div className="lg:sticky lg:top-32 lg:self-start">
                    <SectionHeading
                        eyebrow="FAQ"
                        title="Questions we hear often"
                        description="Can't find what you're looking for? Send us a message and a senior engineer will reply within one business day."
                    />
                    <ButtonLink href="/contact" variant="outline" className="mt-8">
                        Ask a question
                    </ButtonLink>
                </div>
                <div className="divide-y divide-line border-y border-line">
                    {faqs.map((faq) => (
                        <details key={faq.q} className="group py-6 [&_summary::-webkit-details-marker]:hidden">
                            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left">
                                <span className="font-display text-lg font-medium text-ink">{faq.q}</span>
                                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-all group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-white">
                                    <Plus className="h-4 w-4" />
                                </span>
                            </summary>
                            <p className="mt-4 max-w-2xl pr-12 leading-relaxed text-muted-foreground">{faq.a}</p>
                        </details>
                    ))}
                </div>
            </Container>
        </section>
    );
}
