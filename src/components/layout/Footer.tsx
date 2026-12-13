import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { company, services } from "@/data/site";
import { Container } from "@/components/ui/primitives";

const companyLinks = [
    { name: "About us", href: "/about" },
    { name: "Our work", href: "/portfolio" },
    { name: "How we work", href: "/services#process" },
    { name: "Contact", href: "/contact" },
];

export function Footer() {
    return (
        <footer className="relative overflow-hidden bg-ink text-white">
            <Container className="relative pt-20 pb-10">
                <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
                    <div className="space-y-6">
                        <Link href="/" className="inline-flex rounded-xl bg-white px-4 py-2.5" aria-label="Confyans home">
                            <span className="relative block h-7 w-28">
                                <Image src="/logo.png" alt="Confyans" fill sizes="112px" className="object-contain object-left" />
                            </span>
                        </Link>
                        <p className="max-w-xs text-sm leading-relaxed text-white/60">
                            A software development studio in Kozhikode, Kerala. We design, build and run web, mobile and cloud
                            products for teams around the world.
                        </p>
                        <div className="flex gap-2">
                            {[
                                { icon: Linkedin, label: "LinkedIn", href: company.socials.linkedin },
                                { icon: Github, label: "GitHub", href: company.socials.github },
                                { icon: Twitter, label: "Twitter", href: company.socials.twitter },
                            ].map(({ icon: Icon, label, href }) => (
                                <Link
                                    key={label}
                                    href={href}
                                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-lime hover:text-lime"
                                >
                                    <Icon className="h-4 w-4" />
                                    <span className="sr-only">{label}</span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white/40">Services</h3>
                        <ul className="mt-5 space-y-3 text-sm">
                            {services.map((s) => (
                                <li key={s.id}>
                                    <Link href={`/services#${s.id}`} className="text-white/70 transition-colors hover:text-white">
                                        {s.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white/40">Company</h3>
                        <ul className="mt-5 space-y-3 text-sm">
                            {companyLinks.map((l) => (
                                <li key={l.name}>
                                    <Link href={l.href} className="text-white/70 transition-colors hover:text-white">
                                        {l.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white/40">Get in touch</h3>
                        <ul className="mt-5 space-y-4 text-sm text-white/70">
                            <li>
                                <a href={`mailto:${company.email}`} className="flex items-center gap-3 hover:text-white">
                                    <Mail className="h-4 w-4 text-lime" /> {company.email}
                                </a>
                            </li>
                            <li>
                                <a href={company.phoneHref} className="flex items-center gap-3 hover:text-white">
                                    <Phone className="h-4 w-4 text-lime" /> {company.phone}
                                </a>
                            </li>
                            <li className="flex gap-3">
                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                                <span>
                                    {company.address.slice(0, 3).map((line) => (
                                        <span key={line} className="block">
                                            {line}
                                        </span>
                                    ))}
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-20 select-none font-display text-[18vw] leading-none font-semibold tracking-tighter text-white/[0.04] lg:text-[13rem]" aria-hidden>
                    confyans
                </div>

                <div className="flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} Confyans. All rights reserved.</p>
                    <p>Designed & built in Kozhikode, India.</p>
                </div>
            </Container>
        </footer>
    );
}
