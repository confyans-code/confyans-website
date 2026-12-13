import Image from "next/image";
import { CheckCircle2, GitBranch, Activity } from "lucide-react";
import { ButtonLink, Container, Eyebrow } from "@/components/ui/primitives";
import { techStack } from "@/data/site";

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-ink pt-36 lg:pt-44">
            <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]" />
            <div className="pointer-events-none absolute -top-48 left-1/4 h-[600px] w-[800px] rounded-full bg-primary/30 blur-[140px]" />
            <div className="pointer-events-none absolute top-1/3 -right-40 h-[400px] w-[500px] rounded-full bg-lime/10 blur-[120px]" />

            <Container className="relative">
                <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
                    <div>
                        <Eyebrow dark>Software development studio · Kozhikode, India</Eyebrow>
                        <h1 className="mt-6 font-display text-5xl leading-[1.02] font-semibold tracking-tight text-balance text-white sm:text-6xl lg:text-7xl">
                            We build software you can{" "}
                            <span className="relative whitespace-nowrap text-lime">
                                count on
                                <svg
                                    className="absolute -bottom-2 left-0 w-full"
                                    viewBox="0 0 300 12"
                                    fill="none"
                                    preserveAspectRatio="none"
                                    aria-hidden
                                >
                                    <path d="M2 9C60 3 180 1 298 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                </svg>
                            </span>
                            .
                        </h1>
                        <p className="mt-8 max-w-xl text-lg leading-relaxed text-pretty text-white/65">
                            Confyans is a senior team of engineers and designers who turn ideas into reliable web apps, mobile
                            apps and cloud platforms — from the first sketch to production and beyond.
                        </p>
                        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                            <ButtonLink href="/contact" variant="lime">
                                Start a project
                            </ButtonLink>
                            <ButtonLink href="/portfolio" variant="outline-dark" arrow={false}>
                                See our work
                            </ButtonLink>
                        </div>
                        <ul className="mt-10 grid gap-3 text-sm text-white/70 sm:grid-cols-3">
                            {["Free discovery call", "Fixed estimates", "You own the code"].map((item) => (
                                <li key={item} className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-lime" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-primary/20">
                            <Image
                                src="/images/hero-visual.png"
                                alt="Abstract visualisation of connected software systems"
                                fill
                                sizes="(min-width: 1024px) 40vw, 90vw"
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                        </div>

                        <div className="absolute -left-4 top-10 w-60 rounded-2xl border border-white/10 bg-ink-2/90 p-4 shadow-xl backdrop-blur-md sm:-left-10">
                            <div className="flex items-center gap-2 text-xs text-white/50">
                                <GitBranch className="h-3.5 w-3.5" /> main · sprint 06
                            </div>
                            <div className="mt-2 text-sm font-medium text-white">Checkout flow shipped to production</div>
                            <div className="mt-3 flex items-center gap-2 text-xs text-lime">
                                <span className="h-1.5 w-1.5 rounded-full bg-lime" /> All 248 tests passing
                            </div>
                        </div>

                        <div className="absolute -right-2 bottom-10 w-52 rounded-2xl border border-white/10 bg-white p-4 shadow-xl sm:-right-8">
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                                <span>Uptime · 30 days</span>
                                <Activity className="h-3.5 w-3.5 text-primary" />
                            </div>
                            <div className="mt-1 font-display text-3xl font-semibold text-ink">99.99%</div>
                            <div className="mt-3 flex h-6 items-end gap-[3px]">
                                {[60, 75, 55, 80, 90, 70, 95, 85, 100, 92, 88, 96].map((h, i) => (
                                    <span key={i} className="flex-1 rounded-sm bg-primary/80" style={{ height: `${h}%` }} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </Container>

            {/* Tech marquee */}
            <div className="relative mt-24 border-t border-white/10 py-8">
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
