import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui/primitives";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { Highlights } from "@/components/sections/Highlights";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
    title: "Our Work",
    description:
        "Case studies from Confyans: fintech dashboards, e-commerce apps, healthcare cloud migrations, IoT platforms, logistics systems and AI analytics.",
};

export default function PortfolioPage() {
    return (
        <>
            <PageHero
                eyebrow="Case studies"
                title="Real products, real results"
                description="A selection of projects we've delivered for clients across fintech, retail, healthcare, IoT, logistics and marketing. Each one started with a problem worth solving."
            />
            <Highlights />
            <section className="bg-paper py-20 lg:py-28">
                <Container>
                    <PortfolioGrid />
                </Container>
            </section>
            <CTA title="Your project could be next" />
        </>
    );
}
