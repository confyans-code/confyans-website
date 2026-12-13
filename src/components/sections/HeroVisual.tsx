import { Check, Loader2 } from "lucide-react";

/* Syntax-highlighted lines for the editor mockup: [indent, tokens] */
type Tok = [string, string];
const k = "text-[#c792ea]"; // keyword
const f = "text-[#82aaff]"; // function
const s = "text-lime"; // string
const p = "text-white/70"; // punctuation / plain
const c = "text-white/30"; // comment
const t = "text-[#ffcb6b]"; // type / component

const lines: [number, Tok[]][] = [
    [0, [["// ship it with confidence", c]]],
    [0, [["import ", k], ["{ ", p], ["deploy", f], [" } ", p], ["from ", k], ['"@confyans/cloud"', s]]],
    [0, []],
    [0, [["export async function ", k], ["launch", f], ["(app: ", p], ["App", t], [") {", p]]],
    [1, [["const ", k], ["build ", p], ["= await ", k], ["app", p], [".", p], ["test", f], ["({ coverage: ", p], ["true", k], [" })", p]]],
    [1, [["if ", k], ["(!build.passing) ", p], ["return ", k], ["fix", f], ["(build)", p]]],
    [0, []],
    [1, [["return ", k], ["deploy", f], ["(build, {", p]]],
    [2, [["regions: ", p], ['["ap-south-1"', s], [", ", p], ['"eu-west-1"]', s], [",", p]]],
    [2, [["zeroDowntime: ", p], ["true", k], [",", p]]],
    [2, [["monitor: ", p], ['"24/7"', s], [",", p]]],
    [1, [["})", p]]],
    [0, [["}", p]]],
];

const pipeline = [
    { label: "Build", state: "done" },
    { label: "Test", state: "done" },
    { label: "Security", state: "done" },
    { label: "Deploy", state: "running" },
] as const;

export function HeroVisual() {
    return (
        <div className="relative flex aspect-[4/5] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-ink-2 shadow-2xl shadow-primary/20">
            {/* glow */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/30 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-lime/15 blur-[90px]" />

            {/* window chrome */}
            <div className="relative flex items-center gap-2 border-b border-white/10 px-5 py-4">
                <span className="h-3 w-3 rounded-full bg-white/15" />
                <span className="h-3 w-3 rounded-full bg-white/15" />
                <span className="h-3 w-3 rounded-full bg-lime/70" />
                <div className="ml-4 flex gap-1 font-mono text-[11px]">
                    <span className="rounded-md bg-white/10 px-2.5 py-1 text-white/80">launch.ts</span>
                    <span className="px-2.5 py-1 text-white/35">app.tsx</span>
                </div>
            </div>

            {/* editor */}
            <div className="relative flex-1 px-5 pt-5 overflow-hidden font-mono text-[10px] leading-[1.9] sm:text-[13px]" aria-hidden>
                {lines.map(([indent, toks], i) => (
                    <div key={i} className="flex whitespace-pre">
                        <span className="w-7 shrink-0 text-right text-white/20 select-none">{i + 1}</span>
                        <span style={{ paddingLeft: `${1 + indent * 1.25}rem` }}>
                            {toks.map(([text, cls], j) => (
                                <span key={j} className={cls}>
                                    {text}
                                </span>
                            ))}
                            {i === 10 && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-lime" />}
                        </span>
                    </div>
                ))}
            </div>

            {/* pipeline */}
            <div className="relative m-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
                <div className="flex items-center justify-between font-mono text-[11px] text-white/45">
                    <span>pipeline #1284 · main</span>
                    <span className="text-lime">● live</span>
                </div>
                <div className="mt-3 grid grid-cols-4 gap-2">
                    {pipeline.map((step) => (
                        <div key={step.label}>
                            <div
                                className={`h-1.5 rounded-full ${
                                    step.state === "done" ? "bg-lime" : "bg-gradient-to-r from-primary to-primary/20"
                                }`}
                            />
                            <div className="mt-2 flex items-center gap-1.5 text-[11px] text-white/70">
                                {step.state === "done" ? (
                                    <Check className="h-3 w-3 text-lime" strokeWidth={3} />
                                ) : (
                                    <Loader2 className="h-3 w-3 animate-spin text-primary" />
                                )}
                                {step.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
