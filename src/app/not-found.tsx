import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className="site-theme relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink px-5 text-center">
            <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
            <div className="pointer-events-none absolute top-1/4 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-primary/25 blur-[120px]" />
            <div className="relative">
                <Link href="/" className="mx-auto mb-16 inline-flex rounded-xl bg-white px-4 py-2.5" aria-label="Confyans home">
                    <span className="relative block h-7 w-28">
                        <Image src="/logo.png" alt="Confyans" fill sizes="112px" className="object-contain" />
                    </span>
                </Link>
                <p className="font-mono text-sm tracking-[0.2em] text-lime">ERROR 404</p>
                <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight text-white sm:text-7xl">Page not found</h1>
                <p className="mx-auto mt-6 max-w-md text-lg text-white/60">
                    Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been removed or never existed.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Link
                        href="/"
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 text-sm font-semibold text-ink transition-colors hover:bg-[#82ec44]"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to home
                    </Link>
                    <Link
                        href="/contact"
                        className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    >
                        Contact us
                    </Link>
                </div>
            </div>
        </div>
    );
}
