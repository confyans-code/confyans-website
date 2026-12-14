import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { services, techStack } from "@/data/site";

const featured = ["web", "mobile", "cloud", "data"];

export function Hero() {
    const cards = services.filter((s) => featured.includes(s.id));

    return (
        <section className="relative isolate overflow-hidden bg-ink">
            {/* Background photo */}
            <Image
                src="/images/hero-innovation.jpg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="-z-20 object-cover object-[center_70%]"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/75 to-ink/20" />
            <div className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-ink to-transparent" />
            <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_65%)]" />
            <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/25 blur-[140px]" />

            <Container className="relative flex flex-col items-center pt-32 text-center lg:pt-40">
                <Link
                    href="/services"
                    className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1.5 pr-3 pl-1.5 text-xs text-white/80 backdrop-blur-md transition-colors hover:border-white/30 sm:text-sm"
                >
                    <span className="inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-0.5 text-xs font-semibold text-ink">
                        <Sparkles className="h-3 w-3" /> New
                    </span>
                    AI &amp; cloud engineering for growing teams
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <h1 className="mt-8 max-w-5xl font-display text-5xl leading-[1.02] font-semibold tracking-tight text-balance text-white sm:text-6xl lg:text-8xl">
                    Technology that moves your business <span className="text-lime">forward</span>.
                </h1>

                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-white/70">
                    Confyans is a senior team of engineers and designers in Kozhikode, India. We turn ideas into reliable
                    web apps, mobile apps and cloud platforms, from the first sketch to production and beyond.
                </p>

                <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                    <ButtonLink href="/contact" variant="lime">
                        Start a project
                    </ButtonLink>
                    <ButtonLink href="/portfolio" variant="outline-dark" arrow={false}>
                        See our work
                    </ButtonLink>
                </div>

                <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-white/70">
                    {["Free discovery call", "Fixed estimates", "You own the code"].map((item) => (
                        <li key={item} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-lime" />
                            {item}
                        </li>
                    ))}
                </ul>

                {/* Service tiles */}
                <div className="mt-16 grid w-full grid-cols-2 gap-3 text-left sm:mt-20 lg:mt-32 lg:grid-cols-4">
                    {cards.map((s) => (
                        <Link
                            key={s.id}
                            href={`/services#${s.id}`}
                            className="group rounded-2xl border border-white/10 bg-ink/55 p-4 sm:p-5 backdrop-blur-md transition-colors hover:border-lime/40 hover:bg-ink/75"
                        >
                            <div className="flex items-center justify-between">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-lime">
                                    <s.icon className="h-5 w-5" />
                                </span>
                                <ArrowUpRight className="h-4 w-4 text-white/30 transition-colors group-hover:text-lime" />
                            </div>
                            <h3 className="mt-4 font-display text-sm font-semibold text-white sm:text-base">{s.title}</h3>
                            <p className="mt-1 hidden text-sm leading-relaxed text-white/60 sm:block">{s.short}</p>
                        </Link>
                    ))}
                </div>
            </Container>

            {/* Tech marquee */}
            <div className="relative mt-16 border-t border-white/10 bg-ink/60 py-8 backdrop-blur-sm">
                <p className="mb-6 text-center font-mono text-xs uppercase tracking-[0.18em] text-white/40">
                    The technology we work with every day
                </p>
                <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                    <div className="flex w-max animate-marquee gap-12 pr-12">
                        {[...techStack, ...techStack].map((tech, i) => (
                            <span
                                key={`${tech}-${i}`}
                                className="font-display text-xl font-medium whitespace-nowrap text-white/35"
                                aria-hidden={i >= techStack.length}
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
