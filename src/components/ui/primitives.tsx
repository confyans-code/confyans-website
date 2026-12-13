import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "lime" | "outline" | "outline-dark" | "white";

const buttonStyles: Record<ButtonVariant, string> = {
    primary: "bg-primary text-white hover:bg-[#1f52dc] shadow-[0_8px_24px_-8px_rgba(47,102,246,0.6)]",
    lime: "bg-lime text-ink hover:bg-[#82ec44] shadow-[0_8px_24px_-8px_rgba(110,224,42,0.55)]",
    outline: "border border-line bg-white text-ink hover:border-ink/30",
    "outline-dark": "border border-white/15 bg-white/5 text-white hover:bg-white/10 hover:border-white/30",
    white: "bg-white text-ink hover:bg-white/90",
};

export function ButtonLink({
    href,
    children,
    variant = "primary",
    className,
    arrow = true,
}: {
    href: string;
    children: React.ReactNode;
    variant?: ButtonVariant;
    className?: string;
    arrow?: boolean;
}) {
    return (
        <Link
            href={href}
            className={cn(
                "group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                buttonStyles[variant],
                className
            )}
        >
            {children}
            {arrow && (
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
        </Link>
    );
}

export function Eyebrow({ children, dark = false, className }: { children: React.ReactNode; dark?: boolean; className?: string }) {
    return (
        <div
            className={cn(
                "inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em]",
                dark ? "text-white/60" : "text-muted-foreground",
                className
            )}
        >
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            {children}
        </div>
    );
}

export function SectionHeading({
    eyebrow,
    title,
    description,
    dark = false,
    align = "left",
    className,
}: {
    eyebrow?: string;
    title: React.ReactNode;
    description?: React.ReactNode;
    dark?: boolean;
    align?: "left" | "center";
    className?: string;
}) {
    return (
        <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
            {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
            <h2
                className={cn(
                    "mt-4 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl",
                    dark ? "text-white" : "text-ink"
                )}
            >
                {title}
            </h2>
            {description && (
                <p className={cn("mt-5 text-lg leading-relaxed text-pretty", dark ? "text-white/65" : "text-muted-foreground")}>
                    {description}
                </p>
            )}
        </div>
    );
}

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={cn("mx-auto w-full max-w-7xl px-5 md:px-8", className)}>{children}</div>;
}

/** Dark hero band used at the top of inner pages */
export function PageHero({
    eyebrow,
    title,
    description,
    children,
}: {
    eyebrow: string;
    title: React.ReactNode;
    description: React.ReactNode;
    children?: React.ReactNode;
}) {
    return (
        <section className="relative overflow-hidden bg-ink pt-36 pb-20 lg:pt-44 lg:pb-28">
            <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
            <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]" />
            <div className="pointer-events-none absolute -bottom-40 right-0 h-[320px] w-[420px] rounded-full bg-lime/10 blur-[100px]" />
            <Container className="relative">
                <Eyebrow dark>{eyebrow}</Eyebrow>
                <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
                    {title}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-white/65">{description}</p>
                {children}
            </Container>
        </section>
    );
}
