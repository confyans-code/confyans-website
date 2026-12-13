import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { company } from "@/data/site";
import { Container, PageHero, Eyebrow } from "@/components/ui/primitives";
import { ContactForm } from "@/components/contact/ContactForm";
import { FAQ } from "@/components/sections/FAQ";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Start a project with Confyans. Tell us what you're building and a senior engineer will reply within one business day.",
};

const nextSteps = [
    { title: "We reply within one business day", description: "A senior engineer reads every message and replies personally." },
    { title: "Free 30-minute discovery call", description: "We talk through your goals, users, constraints and timeline." },
    { title: "Proposal & estimate", description: "You receive a written scope, approach and estimate — no obligation." },
];

export default function ContactPage() {
    return (
        <>
            <PageHero
                eyebrow="Contact"
                title="Tell us what you're building"
                description="Whether you have a detailed spec or just an idea, we'd love to hear about it. Share a few details and we'll be in touch within one business day."
            />

            <section className="bg-paper py-20 lg:py-28">
                <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
                    <aside className="space-y-10">
                        <div className="space-y-3">
                            <a
                                href={`mailto:${company.email}`}
                                className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-primary/40"
                            >
                                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <Mail className="h-5 w-5" />
                                </span>
                                <span className="flex-1">
                                    <span className="block text-xs text-muted-foreground">Email us</span>
                                    <span className="block font-medium text-ink">{company.email}</span>
                                </span>
                                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                            </a>
                            <a
                                href={company.phoneHref}
                                className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-primary/40"
                            >
                                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <Phone className="h-5 w-5" />
                                </span>
                                <span className="flex-1">
                                    <span className="block text-xs text-muted-foreground">Call us</span>
                                    <span className="block font-medium text-ink">{company.phone}</span>
                                </span>
                                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                            </a>
                            <a
                                href={company.mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-start gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-primary/40"
                            >
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <MapPin className="h-5 w-5" />
                                </span>
                                <span className="flex-1">
                                    <span className="block text-xs text-muted-foreground">Visit us</span>
                                    {company.address.map((line) => (
                                        <span key={line} className="block font-medium text-ink">
                                            {line}
                                        </span>
                                    ))}
                                </span>
                                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                            </a>
                            <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <Clock className="h-5 w-5" />
                                </span>
                                <span className="flex-1 space-y-1">
                                    <span className="block text-xs text-muted-foreground">Office hours</span>
                                    {company.hours.map((h) => (
                                        <span key={h.days} className="flex justify-between gap-4 text-sm">
                                            <span className="text-ink/70">{h.days}</span>
                                            <span className="font-medium text-ink">{h.time}</span>
                                        </span>
                                    ))}
                                </span>
                            </div>
                        </div>

                        <div className="rounded-3xl bg-ink p-8 text-white">
                            <Eyebrow dark>What happens next</Eyebrow>
                            <ol className="mt-6 space-y-6">
                                {nextSteps.map((s, i) => (
                                    <li key={s.title} className="flex gap-4">
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 font-mono text-xs text-lime">
                                            {i + 1}
                                        </span>
                                        <div>
                                            <h3 className="font-medium">{s.title}</h3>
                                            <p className="mt-1 text-sm leading-relaxed text-white/60">{s.description}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </aside>

                    <ContactForm />
                </Container>
            </section>

            <FAQ />
        </>
    );
}
