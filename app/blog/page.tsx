import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

export const metadata: Metadata = {
    title: "Blog & Insights",
    description: "Engineering insights, technical guides, and industry perspectives from the NexaForge team.",
};

const posts = [
    {
        title: "Why Microservices Aren't Always the Answer",
        excerpt: "A pragmatic look at when microservices architecture genuinely helps — and when it creates unnecessary complexity for early-stage products.",
        category: "Architecture",
        readTime: "8 min",
        date: "Feb 15, 2026",
        color: "from-[#2563EB] to-[#06B6D4]",
    },
    {
        title: "Building Multi-tenant SaaS: A Practical Guide",
        excerpt: "From database-per-tenant to shared schema strategies — how we architect multi-tenant SaaS platforms that scale without breaking the bank.",
        category: "SaaS",
        readTime: "12 min",
        date: "Feb 8, 2026",
        color: "from-[#7C3AED] to-[#06B6D4]",
    },
    {
        title: "React Server Components: Are They Production Ready?",
        excerpt: "We put RSC through its paces on a real enterprise project. Here's what worked, what didn't, and what to watch out for.",
        category: "Frontend",
        readTime: "6 min",
        date: "Jan 28, 2026",
        color: "from-[#059669] to-[#06B6D4]",
    },
    {
        title: "The Hidden Cost of Technical Debt",
        excerpt: "How unaddressed technical debt compounds over time — and the ROI calculation your leadership team needs to see before approving a refactor.",
        category: "Engineering",
        readTime: "10 min",
        date: "Jan 20, 2026",
        color: "from-[#DB2777] to-[#7C3AED]",
    },
    {
        title: "AI Integration Patterns for Enterprise Apps in 2026",
        excerpt: "From RAG pipelines to function calling — practical patterns for integrating LLMs into production enterprise applications.",
        category: "AI",
        readTime: "15 min",
        date: "Jan 10, 2026",
        color: "from-[#D97706] to-[#059669]",
    },
    {
        title: "Kubernetes Cost Optimization: 7 Strategies That Work",
        excerpt: "Real-world tactics we use to reduce Kubernetes infrastructure costs by 40–60% for our clients without sacrificing reliability.",
        category: "DevOps",
        readTime: "9 min",
        date: "Jan 2, 2026",
        color: "from-[#0EA5E9] to-[#2563EB]",
    },
];

export default function BlogPage() {
    return (
        <div>
            <div className="bg-[#111827] py-20 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="relative max-w-7xl mx-auto container-padding text-center">
                    <p className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-4">Blog & Insights</p>
                    <h1 className="text-3xl sm:text-5xl font-bold text-white mb-6">
                        Engineering <span className="gradient-text">Perspectives</span>
                    </h1>
                    <p className="text-[#D1D5DB] text-xl max-w-2xl mx-auto">
                        Practical insights from the engineers building tomorrow's products.
                    </p>
                </div>
            </div>

            <div className="bg-[#0B0F19] py-20">
                <div className="max-w-7xl mx-auto container-padding">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {posts.map((post) => (
                            <article
                                key={post.title}
                                className="group bg-[#1F2937] border border-white/5 rounded-2xl overflow-hidden card-hover cursor-pointer"
                            >
                                <div className={`h-1.5 bg-gradient-to-r ${post.color}`} />
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-xs font-semibold text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded-full">
                                            {post.category}
                                        </span>
                                        <div className="flex items-center gap-1 text-[#6B7280] text-xs">
                                            <Clock className="w-3 h-3" /> {post.readTime}
                                        </div>
                                    </div>
                                    <h2 className="text-white font-bold text-lg mb-3 leading-snug group-hover:text-[#06B6D4] transition-colors">
                                        {post.title}
                                    </h2>
                                    <p className="text-[#6B7280] text-sm leading-relaxed mb-5">{post.excerpt}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[#6B7280] text-xs">{post.date}</span>
                                        <span className="flex items-center gap-1 text-[#2563EB] text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                            Read more <ArrowRight className="w-3 h-3" />
                                        </span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
