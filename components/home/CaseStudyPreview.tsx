import Link from "next/link";
import { ArrowRight, TrendingUp, Lightbulb, Target } from "lucide-react";

export default function CaseStudyPreview() {
    return (
        <section className="section-padding bg-[#0B0F19]">
            <div className="max-w-7xl mx-auto container-padding">
                <div className="text-center mb-12">
                    <p className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-3">
                        Case Study
                    </p>
                    <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4">
                        From challenge to{" "}
                        <span className="gradient-text">measurable results</span>
                    </h2>
                </div>

                {/* Case Study Card */}
                <div className="bg-[#1F2937] border border-white/5 rounded-3xl overflow-hidden">
                    <div className="grid md:grid-cols-3">
                        {/* Challenge */}
                        <div className="p-8 border-b md:border-b-0 md:border-r border-white/5 group">
                            <div className="w-10 h-10 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/20 flex items-center justify-center mb-4">
                                <Target className="w-5 h-5 text-[#EF4444]" />
                            </div>
                            <div className="text-[#EF4444] text-xs font-semibold uppercase tracking-widest mb-2">
                                Challenge
                            </div>
                            <h3 className="text-white font-semibold mb-3">
                                Legacy fintech platform crashing under 10k+ concurrent users
                            </h3>
                            <p className="text-[#6B7280] text-sm leading-relaxed">
                                A UK-based fintech startup with 200k users was experiencing 40% error rates and 8-second load times on their aging Node monolith.
                            </p>
                        </div>

                        {/* Solution */}
                        <div className="p-8 border-b md:border-b-0 md:border-r border-white/5">
                            <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/20 flex items-center justify-center mb-4">
                                <Lightbulb className="w-5 h-5 text-[#F59E0B]" />
                            </div>
                            <div className="text-[#F59E0B] text-xs font-semibold uppercase tracking-widest mb-2">
                                Solution
                            </div>
                            <h3 className="text-white font-semibold mb-3">
                                Microservices migration with Redis caching & Kubernetes
                            </h3>
                            <p className="text-[#6B7280] text-sm leading-relaxed">
                                We redesigned the architecture using microservices, introduced Redis caching layers, and deployed on AWS EKS with auto-scaling.
                            </p>
                        </div>

                        {/* Results */}
                        <div className="p-8">
                            <div className="w-10 h-10 rounded-xl bg-[#10B981]/10 border border-[#10B981]/20 flex items-center justify-center mb-4">
                                <TrendingUp className="w-5 h-5 text-[#10B981]" />
                            </div>
                            <div className="text-[#10B981] text-xs font-semibold uppercase tracking-widest mb-2">
                                Results
                            </div>
                            <h3 className="text-white font-semibold mb-3">
                                300% performance boost, 99.9% uptime
                            </h3>
                            <div className="space-y-3 mb-4">
                                {[
                                    { metric: "99.9%", label: "Uptime achieved" },
                                    { metric: "0.4s", label: "Avg load time" },
                                    { metric: "500k+", label: "Users supported" },
                                ].map((r) => (
                                    <div key={r.label} className="flex items-center justify-between">
                                        <span className="text-[#6B7280] text-xs">{r.label}</span>
                                        <span className="text-[#10B981] font-bold text-sm">{r.metric}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-white/5 p-6 flex justify-center">
                        <Link
                            href="/portfolio"
                            className="flex items-center gap-2 text-[#2563EB] font-medium hover:text-[#06B6D4] transition-colors"
                        >
                            View All Case Studies <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
