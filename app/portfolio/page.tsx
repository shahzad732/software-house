import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
    title: "Portfolio",
    description: "Case studies and projects by NexaForge — see how we've helped startups and enterprises build scalable digital products.",
};

const caseStudies = [
    {
        title: "FinEdge — Fintech Platform Overhaul",
        category: "FinTech",
        tech: ["Next.js", "Node.js", "Redis", "AWS EKS"],
        description: "Migrated a legacy fintech monolith to microservices, supporting 500k+ users with 99.9% uptime.",
        challenge: "40% error rate under peak load",
        result: "300% performance boost, 0.4s load time",
        color: "from-[#2563EB] to-[#06B6D4]",
    },
    {
        title: "EduCore — Learning Management System",
        category: "EdTech",
        tech: ["React", "Node.js", "MongoDB", "Firebase"],
        description: "Built a full LMS platform with live classes, quizzes, progress tracking, and parent dashboards.",
        challenge: "Manual paper-based learning management",
        result: "10,000 active students in first semester",
        color: "from-[#7C3AED] to-[#06B6D4]",
    },
    {
        title: "RetailPro — eCommerce Ecosystem",
        category: "eCommerce",
        tech: ["Shopify", "Next.js", "Node.js", "Stripe"],
        description: "Custom Shopify storefront with headless commerce, subscription products, and a loyalty program.",
        challenge: "Poor conversion on default Shopify theme",
        result: "74% increase in conversion rate",
        color: "from-[#059669] to-[#06B6D4]",
    },
    {
        title: "SwiftBuild — SaaS Project Management",
        category: "SaaS",
        tech: ["Next.js", "PostgreSQL", "Redis", "Kubernetes"],
        description: "End-to-end SaaS build for a construction project management tool with real-time collaboration.",
        challenge: "No affordable SaaS for mid-size construction firms",
        result: "200 paying clients in 3 months post-launch",
        color: "from-[#DB2777] to-[#7C3AED]",
    },
    {
        title: "HealthTech — Telemedicine Portal",
        category: "Healthcare",
        tech: ["React", "Node.js", "MongoDB", "WebRTC"],
        description: "HIPAA-compliant telemedicine platform with video consultations, prescriptions, and EHR integration.",
        challenge: "No secure remote consultation system",
        result: "1,000+ daily consultations in 6 months",
        color: "from-[#D97706] to-[#059669]",
    },
    {
        title: "DataDriven — Analytics Dashboard",
        category: "Data & AI",
        tech: ["Python", "React", "MongoDB", "AWS"],
        description: "Real-time business intelligence dashboard consolidating data from 12 different sources.",
        challenge: "Siloed data across 12 tools, no unified view",
        result: "90% reduction in reporting time",
        color: "from-[#0EA5E9] to-[#2563EB]",
    },
];

export default function PortfolioPage() {


    return (
        <div>
            {/* Hero */}
            <div className="bg-[#111827] py-20 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="relative max-w-7xl mx-auto container-padding text-center">
                    <p className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-4">Our Work</p>
                    <h1 className="text-3xl sm:text-5xl font-bold text-white mb-6">
                        Case Studies & <span className="gradient-text">Results</span>
                    </h1>
                    <p className="text-[#D1D5DB] text-xl max-w-2xl mx-auto">
                        Real projects, real challenges, measurable outcomes.
                    </p>
                </div>
            </div>

            {/* Projects Grid */}
            <div className="bg-[#0B0F19] py-20">
                <div className="max-w-7xl mx-auto container-padding">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {caseStudies.map((cs) => (
                            <div key={cs.title} className="bg-[#1F2937] border border-white/5 rounded-2xl overflow-hidden card-hover group">
                                {/* Color Header */}
                                <div className={`h-2 bg-gradient-to-r ${cs.color}`} />
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-xs font-semibold text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded-full">{cs.category}</span>
                                        <ExternalLink className="w-4 h-4 text-[#6B7280] group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="text-white font-bold text-lg mb-3 group-hover:text-[#06B6D4] transition-colors">{cs.title}</h3>
                                    <p className="text-[#6B7280] text-sm leading-relaxed mb-5">{cs.description}</p>
                                    <div className="space-y-3 mb-5">
                                        <div className="bg-[#EF4444]/5 border border-[#EF4444]/10 rounded-lg p-3">
                                            <div className="text-[#EF4444] text-xs font-semibold mb-1">CHALLENGE</div>
                                            <p className="text-[#D1D5DB] text-xs">{cs.challenge}</p>
                                        </div>
                                        <div className="bg-[#10B981]/5 border border-[#10B981]/10 rounded-lg p-3">
                                            <div className="text-[#10B981] text-xs font-semibold mb-1">RESULT</div>
                                            <p className="text-[#D1D5DB] text-xs">{cs.result}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {cs.tech.map((t) => (
                                            <span key={t} className="text-xs text-[#6B7280] bg-[#0B0F19] px-2 py-1 rounded-md border border-white/5">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white font-semibold rounded-xl hover:opacity-90 transition-all">
                            Start Your Project <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
