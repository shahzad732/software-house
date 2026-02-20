import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B0F19] pt-20">
            {/* Grid background */}
            <div className="absolute inset-0 grid-bg opacity-60" />

            {/* Radial gradient blobs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#06B6D4]/8 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative max-w-7xl mx-auto container-padding text-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1F2937] border border-[#2563EB]/30 rounded-full text-sm text-[#06B6D4] font-medium mb-8">
                    <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-pulse" />
                    Trusted by 50+ companies worldwide
                </div>

                {/* Headline */}
                <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6 fade-in-up">
                    Building scalable digital
                    <br />
                    <span className="gradient-text">products for ambitious</span>
                    <br />
                    companies worldwide.
                </h1>

                {/* Subheadline */}
                <p className="text-lg sm:text-xl text-[#D1D5DB] max-w-2xl mx-auto mb-10 leading-relaxed">
                    We design, build, and scale world-class software solutions for
                    startups and enterprises. From MVP to enterprise grade.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                    <Link
                        href="/contact"
                        id="hero-start-project"
                        className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white font-semibold rounded-xl hover:opacity-90 hover:scale-105 transition-all duration-300 glow-blue text-base"
                    >
                        Start Your Project
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                        href="/portfolio"
                        id="hero-view-casestudies"
                        className="flex items-center gap-2 px-8 py-4 bg-[#1F2937] border border-white/10 text-white font-semibold rounded-xl hover:bg-[#1F2937]/80 hover:border-[#2563EB]/40 transition-all duration-300 text-base"
                    >
                        <Play className="w-4 h-4 text-[#06B6D4]" />
                        View Case Studies
                    </Link>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
                    {[
                        { value: "50+", label: "Projects Delivered" },
                        { value: "30+", label: "Happy Clients" },
                        { value: "5+", label: "Years Experience" },
                        { value: "15+", label: "Tech Experts" },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="bg-[#1F2937]/60 border border-white/5 rounded-xl p-4 backdrop-blur-sm"
                        >
                            <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1">
                                {stat.value}
                            </div>
                            <div className="text-[#6B7280] text-xs sm:text-sm">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0B0F19] to-transparent" />
        </section>
    );
}
