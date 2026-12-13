"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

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

    return (
        <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
            <nav
                className={cn(
                    "mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border bg-white/95 pr-2 pl-5 backdrop-blur-xl transition-all md:pl-6",
                    scrolled ? "border-line shadow-[0_10px_40px_-12px_rgba(7,11,24,0.25)]" : "border-white/20"
                )}
                aria-label="Main"
            >
                <Link href="/" className="relative h-7 w-28 shrink-0" aria-label="Confyans home">
                    <Image src="/logo.png" alt="Confyans" fill sizes="112px" className="object-contain object-left" priority />
                </Link>

                <div className="hidden items-center gap-1 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                                isActive(link.href) ? "bg-paper text-ink" : "text-muted-foreground hover:text-ink"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <Link
                    href="/contact"
                    className="hidden h-12 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-primary md:inline-flex"
                >
                    Start a project
                    <ArrowUpRight className="h-4 w-4" />
                </Link>

                <button
                    className="flex h-12 w-12 items-center justify-center rounded-full text-ink md:hidden"
                    onClick={() => setIsOpen((v) => !v)}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </nav>

            {isOpen && (
                <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-line bg-white p-3 shadow-xl md:hidden">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                                "block rounded-2xl px-4 py-3 text-base font-medium",
                                isActive(link.href) ? "bg-paper text-ink" : "text-muted-foreground"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        onClick={() => setIsOpen(false)}
                        className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-ink px-4 py-3.5 text-base font-semibold text-white"
                    >
                        Start a project
                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </div>
            )}
        </header>
    );
}
