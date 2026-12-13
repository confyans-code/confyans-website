import { Mail, Phone } from "lucide-react";
import { company } from "@/data/site";
import { ButtonLink, Container } from "@/components/ui/primitives";

export function CTA({
    title = "Have a project in mind? Let's talk.",
    description = "Tell us what you're building. Within one business day you'll hear back from a senior engineer — not a salesperson — with next steps and honest advice.",
}: {
    title?: string;
    description?: string;
}) {
    return (
        <section className="bg-white p-3 md:p-6">
            <div className="relative overflow-hidden rounded-[2rem] bg-primary py-20 lg:py-28">
                <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
                <div className="pointer-events-none absolute -bottom-40 -left-20 h-[400px] w-[500px] rounded-full bg-lime/30 blur-[120px]" />
                <div className="pointer-events-none absolute -top-40 right-0 h-[400px] w-[500px] rounded-full bg-ink/40 blur-[120px]" />
                <Container className="relative text-center">
                    <h2 className="mx-auto max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
                        {title}
                    </h2>
                    <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-white/80">{description}</p>
                    <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <ButtonLink href="/contact" variant="white">
                            Book a free discovery call
                        </ButtonLink>
                    </div>
                    <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm text-white/80 sm:flex-row sm:gap-8">
                        <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-white">
                            <Mail className="h-4 w-4" /> {company.email}
                        </a>
                        <a href={company.phoneHref} className="flex items-center gap-2 hover:text-white">
                            <Phone className="h-4 w-4" /> {company.phone}
                        </a>
                    </div>
                </Container>
            </div>
        </section>
    );
}
