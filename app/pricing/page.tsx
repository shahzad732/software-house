import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
    title: "Pricing & Engagement Models",
    description: "Transparent pricing for software development services. Dedicated teams, staff augmentation, and project-based delivery for Pakistani and international clients.",
};

const models = [
    {
        title: "Project-Based Delivery",
        subtitle: "Best for well-defined projects",
        pkr: "Starting PKR 150K",
        usd: "Starting $500",
        description: "Fixed scope, fixed price, fixed timeline. Ideal for startups with a clear MVP or a specific feature set to build.",
        features: [
            "Requirements & scoping workshop",
            "Fixed price contract",
            "Dedicated project manager",
            "Weekly progress reports",
            "30-day post-launch support",
            "Source code ownership",
        ],
        cta: "Start a Project",
        highlight: false,
    },
    {
        title: "Dedicated Team",
        subtitle: "Best for scaling product teams",
        pkr: "PKR 350K–700K/mo",
        usd: "$1,200–$2,500/mo",
        description: "A full-time extension of your team. Hand-picked engineers, designers, and QA who work exclusively on your product.",
        features: [
            "2–8 dedicated experts",
            "Direct Slack/Teams access",
            "Daily standups",
            "Agile sprint planning",
            "Monthly performance reviews",
            "Full IP transfer",
        ],
        cta: "Build Your Team",
        highlight: true,
    },
    {
        title: "Staff Augmentation",
        subtitle: "Best for filling skill gaps",
        pkr: "PKR 120K–250K/mo per dev",
        usd: "$400–$900/mo per dev",
        description: "Embed NexaForge specialists directly into your existing team to fill temporary gaps or accelerate delivery.",
        features: [
            "Senior developers on demand",
            "Integrated into your workflow",
            "Flexible engagement periods",
            "Minimum 1-month contract",
            "NDA & IP protection included",
            "Easy scale up/down",
        ],
        cta: "Add to Your Team",
        highlight: false,
    },
];

export default function PricingPage() {
    return (
        <div>
            {/* Hero */}
            <div className="bg-[#111827] py-20 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="relative max-w-7xl mx-auto container-padding text-center">
                    <p className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-4">Pricing</p>
                    <h1 className="text-3xl sm:text-5xl font-bold text-white mb-6">
                        Transparent <span className="gradient-text">Engagement Models</span>
                    </h1>
                    <p className="text-[#D1D5DB] text-xl max-w-2xl mx-auto">
                        No surprises. Choose the model that fits your project, team, and budget.
                    </p>
                </div>
            </div>

            {/* Pricing Cards */}
            <div className="bg-[#0B0F19] py-20">
                <div className="max-w-7xl mx-auto container-padding">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                        {models.map((model) => (
                            <div
                                key={model.title}
                                className={`relative rounded-2xl border p-8 card-hover ${model.highlight
                                    ? "bg-gradient-to-b from-[#1F2937] to-[#1F2937] border-[#2563EB]/40 glow-blue"
                                    : "bg-[#1F2937] border-white/5"
                                    }`}
                            >
                                {model.highlight && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                        <span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white text-xs font-bold px-4 py-1.5 rounded-full">
                                            MOST POPULAR
                                        </span>
                                    </div>
                                )}
                                <div className="mb-6">
                                    <h3 className="text-white text-xl font-bold mb-1">{model.title}</h3>
                                    <p className="text-[#06B6D4] text-sm">{model.subtitle}</p>
                                </div>
                                <div className="mb-6 pb-6 border-b border-white/5">
                                    <div className="text-[#F9FAFB] font-bold text-lg mb-1">{model.pkr}</div>
                                    <div className="text-[#6B7280] text-sm">{model.usd}</div>
                                </div>
                                <p className="text-[#D1D5DB] text-sm leading-relaxed mb-6">{model.description}</p>
                                <ul className="space-y-3 mb-8">
                                    {model.features.map((f) => (
                                        <li key={f} className="flex items-start gap-2 text-[#D1D5DB] text-sm">
                                            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    href="/contact"
                                    className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${model.highlight
                                        ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white hover:opacity-90"
                                        : "bg-[#0B0F19] border border-white/10 text-white hover:border-[#2563EB]/40 hover:bg-[#2563EB]/5"
                                        }`}
                                >
                                    {model.cta} <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        ))}
                    </div>

                    {/* FAQ note */}
                    <div className="text-center bg-[#1F2937] border border-white/5 rounded-2xl p-8">
                        <h3 className="text-white font-bold text-xl mb-3">Need something custom?</h3>
                        <p className="text-[#D1D5DB] mb-5">
                            Every project has unique requirements. Contact us for a tailored quote with no obligation.
                        </p>
                        <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white font-semibold rounded-xl hover:opacity-90 transition-all">
                            Get Custom Quote <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
