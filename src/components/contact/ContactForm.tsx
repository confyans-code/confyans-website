"use client";

import { useRef, useState } from "react";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { services } from "@/data/site";
import { cn } from "@/lib/utils";

const budgets = ["Under ₹5L / $6K", "₹5L – ₹15L / $6K – $18K", "₹15L – ₹40L / $18K – $50K", "₹40L+ / $50K+", "Not sure yet"];
const timelines = ["ASAP", "Within 1 month", "1 – 3 months", "3+ months", "Just exploring"];

const inputClass =
    "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none";
const labelClass = "mb-2 block text-sm font-medium text-ink";

function Chips({ name, options, value, onChange }: { name: string; options: string[]; value: string; onChange: (v: string) => void }) {
    return (
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={name}>
            {options.map((o) => (
                <button
                    type="button"
                    role="radio"
                    aria-checked={value === o}
                    key={o}
                    onClick={() => onChange(value === o ? "" : o)}
                    className={cn(
                        "rounded-full border px-3.5 py-2 text-sm transition-colors",
                        value === o ? "border-primary bg-primary text-white" : "border-line bg-white text-ink/75 hover:border-ink/30"
                    )}
                >
                    {o}
                </button>
            ))}
        </div>
    );
}

export function ContactForm() {
    const formRef = useRef<HTMLFormElement>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [service, setService] = useState("");
    const [budget, setBudget] = useState("");
    const [timeline, setTimeline] = useState("");

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsLoading(true);
        setError(null);

        const form = new FormData(event.currentTarget);
        const name = String(form.get("name") || "").trim();
        const email = String(form.get("email") || "").trim();
        const companyName = String(form.get("company") || "").trim();
        const message = String(form.get("message") || "").trim();

        // The Contact model stores name/email/subject/message, so extra
        // project details are appended to the message body.
        const details = [
            companyName && `Company: ${companyName}`,
            service && `Service: ${service}`,
            budget && `Budget: ${budget}`,
            timeline && `Timeline: ${timeline}`,
        ].filter(Boolean);

        const payload = {
            name,
            email,
            subject: service ? `Project enquiry — ${service}` : "General enquiry",
            message: details.length ? `${message}\n\n---\n${details.join("\n")}` : message,
        };

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!response.ok) throw new Error("Failed to send message");

            formRef.current?.reset();
            setService("");
            setBudget("");
            setTimeline("");
            setIsSuccess(true);
        } catch {
            setError("Something went wrong. Please try again, or email us directly.");
        } finally {
            setIsLoading(false);
        }
    }

    if (isSuccess) {
        return (
            <div className="flex flex-col items-start rounded-3xl border border-line bg-white p-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lime/20 text-[#3d9a0b]">
                    <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-semibold text-ink">Thanks — your message is on its way.</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                    A member of our team will read it and get back to you within one business day.
                </p>
                <button
                    onClick={() => setIsSuccess(false)}
                    className="mt-8 text-sm font-semibold text-primary hover:underline"
                >
                    Send another message
                </button>
            </div>
        );
    }

    return (
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 rounded-3xl border border-line bg-white p-6 sm:p-10">
            <div className="grid gap-6 sm:grid-cols-2">
                <div>
                    <label htmlFor="name" className={labelClass}>
                        Your name <span className="text-primary">*</span>
                    </label>
                    <input id="name" name="name" required maxLength={60} autoComplete="name" className={inputClass} placeholder="Jane Doe" />
                </div>
                <div>
                    <label htmlFor="email" className={labelClass}>
                        Work email <span className="text-primary">*</span>
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className={inputClass}
                        placeholder="jane@company.com"
                    />
                </div>
            </div>
            <div>
                <label htmlFor="company" className={labelClass}>
                    Company <span className="font-normal text-muted-foreground">(optional)</span>
                </label>
                <input id="company" name="company" autoComplete="organization" className={inputClass} placeholder="Acme Inc." />
            </div>

            <fieldset>
                <legend className={labelClass}>What can we help with?</legend>
                <Chips name="Service" options={[...services.map((s) => s.title), "Something else"]} value={service} onChange={setService} />
            </fieldset>

            <div className="grid gap-8 lg:grid-cols-2">
                <fieldset>
                    <legend className={labelClass}>Estimated budget</legend>
                    <Chips name="Budget" options={budgets} value={budget} onChange={setBudget} />
                </fieldset>
                <fieldset>
                    <legend className={labelClass}>Timeline</legend>
                    <Chips name="Timeline" options={timelines} value={timeline} onChange={setTimeline} />
                </fieldset>
            </div>

            <div>
                <label htmlFor="message" className={labelClass}>
                    Tell us about your project <span className="text-primary">*</span>
                </label>
                <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className={inputClass}
                    placeholder="What are you building, who is it for, and what does success look like?"
                />
            </div>

            {error && (
                <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                    {error}
                </p>
            )}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted-foreground">We&apos;ll only use your details to reply to this enquiry.</p>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(47,102,246,0.6)] transition-colors hover:bg-[#1f52dc] disabled:pointer-events-none disabled:opacity-60"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                        </>
                    ) : (
                        <>
                            Send message <Send className="h-4 w-4" />
                        </>
                    )}
                </button>
            </div>
        </form>
    );
}
