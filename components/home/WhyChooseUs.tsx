import { CheckCircle2 } from "lucide-react";

const reasons = [
    { title: "Engineering Excellence", description: "We write clean, tested, documented code that stands the test of time." },
    { title: "Agile & Transparent Workflows", description: "Daily standups, sprint planning, and full visibility into progress." },
    { title: "Scalable Architectures", description: "Systems designed from day one to handle millions of users." },
    { title: "Dedicated Expert Teams", description: "Senior developers, designers, and architects fully committed to your project." },
    { title: "Long-term Partnerships", description: "We're not a vendor — we're your technology partner for the long haul." },
    { title: "Global Delivery Experience", description: "Teams working across timezones with clients in 20+ countries." },
];

export default function WhyChooseUs() {
    return (
        <section className="section-padding bg-[#111827]">
            <div className="max-w-7xl mx-auto container-padding">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left */}
                    <div>
                        <p className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-3">
                            Why Choose Us
                        </p>
                        <h2 className="text-2xl sm:text-4xl font-bold text-white mb-6">
                            The partner you need to{" "}
                            <span className="gradient-text">build with confidence</span>
                        </h2>
                        <p className="text-[#D1D5DB] text-lg leading-relaxed mb-8">
                            We combine deep technical expertise with a genuine commitment to your
                            success. Here's what sets us apart:
                        </p>
                        {/* Featured Stat */}
                        <div className="bg-[#1F2937] border border-[#2563EB]/20 rounded-2xl p-6 glow-blue">
                            <div className="text-4xl font-bold gradient-text mb-1">98%</div>
                            <div className="text-[#D1D5DB] text-sm">Client satisfaction rate based on post-project surveys</div>
                        </div>
                    </div>

                    {/* Right — Checklist */}
                    <div className="space-y-5">
                        {reasons.map((reason) => (
                            <div key={reason.title} className="flex gap-4 group">
                                <div className="shrink-0 mt-0.5">
                                    <CheckCircle2 className="w-5 h-5 text-[#10B981] group-hover:scale-110 transition-transform" />
                                </div>
                                <div>
                                    <h3 className="text-white font-semibold mb-1">{reason.title}</h3>
                                    <p className="text-[#6B7280] text-sm leading-relaxed">{reason.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
