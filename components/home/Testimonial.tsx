import { Star } from "lucide-react";

export default function Testimonial() {
    return (
        <section className="section-padding bg-[#111827]">
            <div className="max-w-4xl mx-auto container-padding text-center">
                <p className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-8">
                    Client Testimonial
                </p>

                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-[#F59E0B] fill-[#F59E0B]" />
                    ))}
                </div>

                <blockquote className="text-xl sm:text-2xl lg:text-3xl font-semibold text-white leading-relaxed mb-8">
                    "NexaForge transformed our outdated platform into a world-class product.
                    Their team moved fast, communicated clearly, and delivered beyond our expectations.
                    <span className="gradient-text"> They're not just developers — they're true technology partners."</span>
                </blockquote>

                <div className="flex items-center justify-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2563EB] to-[#06B6D4] flex items-center justify-center text-white font-bold text-lg">
                        S
                    </div>
                    <div className="text-left">
                        <div className="text-white font-semibold">Sarah Mitchell</div>
                        <div className="text-[#6B7280] text-sm">CTO, FinEdge Technologies · London, UK</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
