import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";

export default function FinalCTA() {
    return (
        <section className="section-padding bg-[#0B0F19] relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 grid-bg opacity-40" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#2563EB]/10 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative max-w-4xl mx-auto container-padding text-center">
                <div className="bg-[#1F2937]/80 border border-[#2563EB]/20 rounded-3xl p-8 sm:p-12 backdrop-blur-sm glow-blue">
                    <p className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-4">
                        Ready to Build?
                    </p>
                    <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                        Let's build something{" "}
                        <span className="gradient-text">great together.</span>
                    </h2>
                    <p className="text-[#D1D5DB] text-lg max-w-xl mx-auto mb-10">
                        Have a project in mind? We'd love to hear about it. Schedule a free consultation and let's explore how we can help.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/contact"
                            id="final-cta-schedule"
                            className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white font-semibold rounded-xl hover:opacity-90 hover:scale-105 transition-all duration-300 text-base"
                        >
                            <Calendar className="w-5 h-5" />
                            Schedule Consultation
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            href="/services"
                            className="px-8 py-4 text-[#D1D5DB] font-semibold rounded-xl hover:text-white border border-white/10 hover:border-white/30 transition-all duration-300 text-base"
                        >
                            Explore Services
                        </Link>
                    </div>

                    {/* Trust Badges */}
                    <div className="flex flex-wrap items-center justify-center gap-6 mt-10 pt-8 border-t border-white/5">
                        {["Free Consultation", "NDA Signing Available", "Response in 24h", "Global Clients"].map((badge) => (
                            <div key={badge} className="flex items-center gap-2 text-[#6B7280] text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                                {badge}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
