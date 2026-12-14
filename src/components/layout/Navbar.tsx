"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { company } from "@/data/site";

const navLinks = [
    { name: "Services", href: "/services" },
    { name: "Work", href: "/portfolio" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
    const solid = scrolled || isOpen;

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
                solid ? "border-white/10 bg-ink/95 shadow-[0_10px_30px_-15px_rgba(7,11,24,0.6)] backdrop-blur-xl" : "border-transparent bg-transparent"
            )}
        >
            <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8" aria-label="Main">
                <Link href="/" className="relative h-7 w-28 shrink-0 md:h-8 md:w-32" aria-label="Confyans home">
                    <Image src="/logo.png" alt="Confyans" fill sizes="128px" className="object-contain object-left" priority />
                </Link>

                <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            aria-current={isActive(link.href) ? "page" : undefined}
                            className={cn(
                                "rounded-full px-5 py-2 text-sm font-medium transition-colors",
                                isActive(link.href) ? "bg-white text-ink" : "text-white/70 hover:bg-white/10 hover:text-white"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="hidden items-center gap-5 md:flex">
                    <a
                        href={`tel:${company.phone.replace(/\s/g, "")}`}
                        className="hidden items-center gap-2 text-sm text-white/70 transition-colors hover:text-white lg:flex"
                    >
                        <Phone className="h-4 w-4 text-lime" />
                        {company.phone}
                    </a>
                    <Link
                        href="/contact"
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-lime px-5 text-sm font-semibold text-ink transition-colors hover:bg-white"
                    >
                        Start a project
                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </div>

                <button
                    className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-white md:hidden"
                    onClick={() => setIsOpen((v) => !v)}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </nav>

            {isOpen && (
                <div className="border-t border-white/10 px-5 pt-3 pb-6 md:hidden">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            aria-current={isActive(link.href) ? "page" : undefined}
                            className={cn(
                                "flex items-center justify-between border-b border-white/10 py-4 font-display text-xl font-medium",
                                isActive(link.href) ? "text-lime" : "text-white"
                            )}
                        >
                            {link.name}
                            <ArrowUpRight className="h-5 w-5 opacity-40" />
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        onClick={() => setIsOpen(false)}
                        className="mt-6 flex items-center justify-center gap-2 rounded-full bg-lime px-4 py-3.5 text-base font-semibold text-ink"
                    >
                        Start a project
                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </div>
            )}
        </header>
    );
}
