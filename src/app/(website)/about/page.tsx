import type { Metadata } from "next";
import Image from "next/image";
import { Lightbulb, Award, Users, HeartHandshake, MapPin, Compass, Telescope } from "lucide-react";
import { company, reasons } from "@/data/site";
import { Container, PageHero, SectionHeading, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
    title: "About Us",
    description:
        "Meet Confyans — a software development studio at UL Cyberpark, Kozhikode. Our story, mission, values and the team behind the work.",
};

const values = [
    {
        title: "Curiosity",
        description:
            "We ask why before we ask how. Understanding the business problem leads to simpler, better software.",
        icon: Lightbulb,
    },
    {
        title: "Craft",
        description:
            "Clean code, thoughtful interfaces and tests we trust. We take pride in work that holds up years later.",
        icon: Award,
    },
    {
        title: "Partnership",
        description:
            "We work as one team with our clients — sharing context, decisions and responsibility for the outcome.",
        icon: Users,
    },
    {
        title: "Integrity",
        description:
            "Honest estimates, transparent progress and straight answers, even when the news isn't what you hoped.",
        icon: HeartHandshake,
    },
];

const team = [
    {
        name: "Alex Johnson",
        role: "CEO & Founder",
        bio: "Sets company direction and works closely with clients on product strategy.",
        image: "/images/team-1.png",
    },
    {
        name: "Sarah Williams",
        role: "CTO",
        bio: "Leads architecture, engineering standards and our cloud practice.",
        image: "/images/team-2.png",
    },
    {
        name: "Michael Brown",
        role: "Lead Developer",
        bio: "Heads the web and mobile teams and reviews every major technical decision.",
        image: "/images/team-3.png",
    },
    {
        name: "Emily Davis",
        role: "Product Manager",
        bio: "Keeps projects on scope and on schedule, and clients always in the loop.",
        image: "/images/team-4.png",
    },
];

export default function AboutPage() {
    return (
        <>
            <PageHero
                eyebrow="About Confyans"
                title="A small, senior team building software people rely on"
                description="Confyans is a software development studio based at UL Cyberpark in Kozhikode, Kerala. We partner with startups and established businesses to design, build and operate digital products."
            />

            {/* Story */}
            <section className="bg-white py-24 lg:py-32">
                <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
                    <Reveal className="relative">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-paper">
                            <Image
                                src="/images/office-environment.png"
                                alt="The Confyans workspace"
                                fill
                                sizes="(min-width: 1024px) 45vw, 100vw"
                                className="object-cover"
                            />
                        </div>
                        <div className="absolute -right-4 -bottom-6 flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-xl sm:-right-8">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-lime">
                                <MapPin className="h-5 w-5" />
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-ink">{company.address[0]}</div>
                                <div className="text-xs text-muted-foreground">{company.address[2]}</div>
                            </div>
                        </div>
                    </Reveal>
                    <div>
                        <SectionHeading eyebrow="Our story" title="Built on the belief that good software builds confidence" />
                        <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
                            <p>
                                The name Confyans comes from <em className="text-ink not-italic font-medium">confidence</em> — the
                                feeling we want every client to have when they launch with us. Confidence that the product works,
                                that it can grow, and that the team behind it will be there when it matters.
                            </p>
                            <p>
                                We started Confyans to offer something we felt was missing: a development partner that combines
                                senior engineering with honest, transparent communication. No bait-and-switch staffing, no black-box
                                progress reports — just a team that cares about your outcomes as much as you do.
                            </p>
                            <p>
                                Today we work across web, mobile, cloud and AI, serving clients in fintech, healthcare, retail,
                                logistics and beyond.
                            </p>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Mission & vision */}
            <section className="bg-paper py-24">
                <Container className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-3xl bg-ink p-10 text-white lg:p-14">
                        <Compass className="h-8 w-8 text-lime" />
                        <h2 className="mt-8 font-display text-3xl font-semibold">Our mission</h2>
                        <p className="mt-4 text-lg leading-relaxed text-white/70">
                            To help businesses grow by building reliable, well-crafted software — and to be a strategic partner
                            in our clients&apos; success, not just a vendor.
                        </p>
                    </div>
                    <div className="rounded-3xl border border-line bg-white p-10 lg:p-14">
                        <Telescope className="h-8 w-8 text-primary" />
                        <h2 className="mt-8 font-display text-3xl font-semibold text-ink">Our vision</h2>
                        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                            To put Kerala on the map as a home for world-class product engineering, trusted by teams across the
                            globe.
                        </p>
                    </div>
                </Container>
            </section>

            {/* Values */}
            <section className="bg-white py-24 lg:py-32">
                <Container>
                    <SectionHeading
                        eyebrow="Our values"
                        title="The principles behind every decision"
                        description="They shape who we hire, how we work and what we're willing to say no to."
                    />
                    <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((v, i) => (
                            <Reveal key={v.title} delay={i * 0.08}>
                                <div className="h-full rounded-3xl border border-line p-8 transition-colors hover:border-primary/30">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                        <v.icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="mt-8 font-display text-xl font-semibold text-ink">{v.title}</h3>
                                    <p className="mt-3 leading-relaxed text-muted-foreground">{v.description}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Team */}
            <section className="bg-paper py-24 lg:py-32">
                <Container>
                    <SectionHeading
                        eyebrow="Leadership"
                        title="The people you'll work with"
                        description="Our leadership team stays hands-on in client work. You'll know them by name."
                    />
                    <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {team.map((m, i) => (
                            <Reveal key={m.name} delay={i * 0.08}>
                                <div className="group">
                                    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-line">
                                        <Image
                                            src={m.image}
                                            alt={m.name}
                                            fill
                                            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                                            className="object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                                        />
                                    </div>
                                    <h3 className="mt-5 font-display text-lg font-semibold text-ink">{m.name}</h3>
                                    <p className="font-mono text-xs uppercase tracking-[0.15em] text-primary">{m.role}</p>
                                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.bio}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </Container>
            </section>

            {/* How we work */}
            <section className="bg-white py-24 lg:py-32">
                <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
                    <div>
                        <Eyebrow>Working with us</Eyebrow>
                        <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                            What clients can count on
                        </h2>
                    </div>
                    <div className="divide-y divide-line border-y border-line">
                        {reasons.map((r, i) => (
                            <div key={r.title} className="grid gap-2 py-7 sm:grid-cols-[3rem_1fr]">
                                <span className="font-mono text-sm text-primary">0{i + 1}</span>
                                <div>
                                    <h3 className="font-display text-xl font-semibold text-ink">{r.title}</h3>
                                    <p className="mt-2 leading-relaxed text-muted-foreground">{r.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            <CTA title="Let's build something great together" />
        </>
    );
}
