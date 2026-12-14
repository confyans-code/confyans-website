import {
    Code2,
    Smartphone,
    Cloud,
    ServerCog,
    ShieldCheck,
    BrainCircuit,
    Landmark,
    HeartPulse,
    ShoppingBag,
    Truck,
    Cpu,
    Megaphone,
    type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Company                                                             */
/* ------------------------------------------------------------------ */

export const company = {
    name: "Confyans",
    tagline: "Software that earns your confidence.",
    email: "contact@confyans.com",
    phone: "+91 8849820062",
    phoneHref: "tel:+918849820062",
    address: ["UL Cyberpark", "Nellikode", "Kozhikode, Kerala 673016", "India"],
    mapUrl: "https://maps.google.com/?q=UL+Cyberpark+Kozhikode",
    hours: [
        { days: "Monday – Friday", time: "9:00 AM – 6:00 PM IST" },
        { days: "Saturday – Sunday", time: "Closed" },
    ],
    socials: {
        linkedin: "#",
        github: "#",
        twitter: "#",
    },
};

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export interface Service {
    id: string;
    title: string;
    short: string;
    description: string;
    icon: LucideIcon;
    deliverables: string[];
    stack: string[];
    outcomes: string[];
    timeline: string;
}

export const services: Service[] = [
    {
        id: "web",
        title: "Web Development",
        short: "Fast, accessible web apps and platforms built on modern frameworks.",
        description:
            "From marketing sites to complex SaaS platforms, we build web products that load fast, rank well and scale with your traffic. Every build ships with a component system, automated tests and a deployment pipeline your team can own.",
        icon: Code2,
        deliverables: [
            "Custom web applications & SaaS platforms",
            "E-commerce storefronts & checkout flows",
            "Progressive Web Apps (PWA)",
            "Headless CMS & content platforms",
            "REST & GraphQL API development",
        ],
        stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "MongoDB"],
        outcomes: ["Core Web Vitals in the green", "SEO-ready architecture", "Reusable design system"],
        timeline: "6 – 16 weeks",
    },
    {
        id: "mobile",
        title: "Mobile Apps",
        short: "Native-feeling iOS and Android apps from a single, maintainable codebase.",
        description:
            "We design and build mobile apps people keep on their home screen. Cross-platform where it saves you money, native where it matters — with offline support, push notifications and analytics wired in from day one.",
        icon: Smartphone,
        deliverables: [
            "iOS & Android app development",
            "React Native cross-platform apps",
            "Mobile UI/UX design & prototyping",
            "App Store & Play Store launch",
            "Maintenance, monitoring & updates",
        ],
        stack: ["React Native", "Expo", "Swift", "Kotlin", "Firebase", "Redux"],
        outcomes: ["One codebase, two platforms", "Smooth 60fps interactions", "Crash & usage analytics"],
        timeline: "8 – 20 weeks",
    },
    {
        id: "cloud",
        title: "Cloud Solutions",
        short: "Migrations and cloud-native architecture on AWS, Azure and Google Cloud.",
        description:
            "We move workloads to the cloud without drama and design new systems to be cloud-native from the start. Expect clear cost forecasts, security baked in, and infrastructure defined as code.",
        icon: Cloud,
        deliverables: [
            "Cloud migration strategy & execution",
            "AWS, Azure & GCP architecture",
            "Serverless & event-driven systems",
            "Cost optimisation reviews",
            "Security, backup & compliance setup",
        ],
        stack: ["AWS", "Azure", "Google Cloud", "Terraform", "Lambda", "CloudFront"],
        outcomes: ["Lower infrastructure spend", "Zero-downtime cutovers", "Auditable infrastructure"],
        timeline: "4 – 12 weeks",
    },
    {
        id: "devops",
        title: "DevOps & Infrastructure",
        short: "CI/CD, containers and observability so you ship daily, not quarterly.",
        description:
            "We automate the path from commit to production. Pipelines, containers, monitoring and alerting — set up so your developers spend time on features instead of firefighting.",
        icon: ServerCog,
        deliverables: [
            "CI/CD pipeline design & setup",
            "Docker & Kubernetes orchestration",
            "Infrastructure as Code (IaC)",
            "Monitoring, logging & alerting",
            "Performance & reliability tuning",
        ],
        stack: ["Docker", "Kubernetes", "GitHub Actions", "Helm", "Prometheus", "Grafana"],
        outcomes: ["Automated, repeatable deploys", "Faster incident recovery", "Visibility into every service"],
        timeline: "3 – 8 weeks",
    },
    {
        id: "qa",
        title: "Quality Assurance",
        short: "Automated and manual testing that catches problems before your users do.",
        description:
            "Quality is designed in, not bolted on. We build test strategies that combine automated suites with exploratory testing, covering functionality, performance, security and accessibility.",
        icon: ShieldCheck,
        deliverables: [
            "Test strategy & planning",
            "Automated end-to-end & API testing",
            "Performance & load testing",
            "Security & vulnerability testing",
            "Accessibility & usability audits",
        ],
        stack: ["Playwright", "Cypress", "Jest", "k6", "Postman", "OWASP ZAP"],
        outcomes: ["Fewer production bugs", "Confident, faster releases", "Documented test coverage"],
        timeline: "Ongoing or 2 – 6 week audits",
    },
    {
        id: "data",
        title: "Data & AI",
        short: "Dashboards, pipelines and machine learning that turn data into decisions.",
        description:
            "We help you collect, clean and use your data. From BI dashboards to production machine-learning and LLM-powered features, we focus on models that solve a measurable business problem.",
        icon: BrainCircuit,
        deliverables: [
            "Data pipelines & warehousing",
            "BI dashboards & reporting",
            "Machine learning models",
            "LLM & AI assistant integration",
            "Predictive analytics",
        ],
        stack: ["Python", "TensorFlow", "FastAPI", "Kafka", "PostgreSQL", "D3.js"],
        outcomes: ["One source of truth", "Automated reporting", "AI features in production"],
        timeline: "6 – 14 weeks",
    },
];

/* ------------------------------------------------------------------ */
/* How we work                                                         */
/* ------------------------------------------------------------------ */

export const processSteps = [
    {
        step: "01",
        title: "Discover",
        duration: "1 – 2 weeks",
        description:
            "We dig into your goals, users and constraints. You get a written scope, technical approach, timeline and fixed estimate before any code is written.",
        output: "Scope document & estimate",
    },
    {
        step: "02",
        title: "Design",
        duration: "1 – 3 weeks",
        description:
            "Wireframes, clickable prototypes and a visual system. We validate flows with you early so there are no surprises during the build.",
        output: "Clickable prototype",
    },
    {
        step: "03",
        title: "Build",
        duration: "Two-week sprints",
        description:
            "Short sprints with a working demo at the end of each one. You get access to a staging environment and a shared board from day one.",
        output: "Demo every sprint",
    },
    {
        step: "04",
        title: "Launch",
        duration: "1 week",
        description:
            "Load testing, security checks, analytics and a rehearsed go-live. We stay on call through launch week to handle anything that comes up.",
        output: "Production release",
    },
    {
        step: "05",
        title: "Support & grow",
        duration: "Ongoing",
        description:
            "Monitoring, maintenance and a roadmap for what comes next. Keep us on a retainer or take full ownership — with complete documentation.",
        output: "Handover or retainer",
    },
];

export const engagementModels = [
    {
        title: "Fixed-scope project",
        bestFor: "Clearly defined products & MVPs",
        description: "Agreed scope, timeline and price up front. Ideal when you know what you need and want budget certainty.",
        points: ["Fixed price & milestones", "Detailed scope document", "Warranty period after launch"],
    },
    {
        title: "Dedicated team",
        bestFor: "Long-term products & scale-ups",
        description: "A cross-functional squad that works as an extension of your company, aligned to your roadmap and rituals.",
        points: ["Developers, QA & PM", "Your tools and processes", "Scale up or down monthly"],
        featured: true,
    },
    {
        title: "Time & materials",
        bestFor: "Evolving scope & R&D",
        description: "Pay for the hours worked with full transparency. Best when requirements are still taking shape.",
        points: ["Weekly time reports", "Change priorities anytime", "No long-term commitment"],
    },
];

/* ------------------------------------------------------------------ */
/* Why us, industries, stack                                          */
/* ------------------------------------------------------------------ */

export const reasons = [
    {
        title: "Senior engineers, not hand-offs",
        description: "The people you meet in discovery are the people who build your product.",
    },
    {
        title: "Transparent from day one",
        description: "Shared boards, staging links and weekly updates. You always know where things stand.",
    },
    {
        title: "You own everything",
        description: "Source code, infrastructure and documentation are yours — no lock-in, ever.",
    },
    {
        title: "Built to be maintained",
        description: "Typed code, automated tests and clear docs so your next developer is productive on day one.",
    },
];

export const industries: { name: string; icon: LucideIcon; description: string }[] = [
    { name: "Fintech", icon: Landmark, description: "Dashboards, payments and real-time analytics with audit trails." },
    { name: "Healthcare", icon: HeartPulse, description: "Secure, compliance-aware systems for patient data and care teams." },
    { name: "Retail & E-commerce", icon: ShoppingBag, description: "Storefronts and shopping apps built to convert." },
    { name: "Logistics", icon: Truck, description: "Fleet tracking, route optimisation and warehouse integrations." },
    { name: "IoT & Smart Devices", icon: Cpu, description: "Device platforms, protocols and real-time control interfaces." },
    { name: "Marketing & Media", icon: Megaphone, description: "Analytics, sentiment tracking and campaign tooling." },
];

export const techStack = [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "React Native",
    "Python",
    "AWS",
    "Google Cloud",
    "Azure",
    "Docker",
    "Kubernetes",
    "Terraform",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "TensorFlow",
];

/** Headline numbers taken from the case studies in portfolio-data.ts */
export const highlights = [
    { value: "99.99%", label: "Uptime after a zero-downtime healthcare cloud migration" },
    { value: "90%", label: "Faster page loads on a real-time fintech dashboard" },
    { value: "150K+", label: "Downloads in three months for a retail shopping app" },
    { value: "25%", label: "Shorter delivery times for a logistics platform" },
];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const faqs = [
    {
        q: "How much does a project cost?",
        a: "It depends on scope, complexity and the engagement model. After a free discovery call we send a written estimate with a breakdown by feature, so you can decide what to build first.",
    },
    {
        q: "How long does it take to build an MVP?",
        a: "Most MVPs launch in 8 to 14 weeks. We prioritise the smallest feature set that proves your idea, then iterate based on real user feedback.",
    },
    {
        q: "Will we own the source code?",
        a: "Yes. All code, designs, infrastructure and documentation are transferred to you. We are happy to sign an NDA before we discuss your project.",
    },
    {
        q: "Do you work with clients outside India?",
        a: "Yes. We work with teams across time zones and keep a few hours of overlap each day for calls, reviews and quick decisions.",
    },
    {
        q: "Can you take over an existing project?",
        a: "Absolutely. We start with a code and infrastructure audit, share what we find, and propose a plan to stabilise and improve the product.",
    },
    {
        q: "What happens after launch?",
        a: "We offer monitoring, maintenance and feature-development retainers. If you prefer to run things in-house, we hand over with full documentation and training.",
    },
];
