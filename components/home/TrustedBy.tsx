export default function TrustedBy() {
    const logos = [
        "Acme Corp", "TechVentures", "CloudScale", "DataDriven", "SwiftBuild",
        "NexaPay", "EduCore", "HealthTech", "RetailPro", "FinEdge",
    ];

    return (
        <section className="bg-[#111827] border-y border-white/5 py-12">
            <div className="max-w-7xl mx-auto container-padding">
                <p className="text-center text-[#6B7280] text-xs sm:text-sm font-semibold uppercase tracking-widest mb-8">
                    Trusted by innovative teams worldwide
                </p>
                <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
                    {logos.map((logo) => (
                        <div
                            key={logo}
                            className="text-[#D1D5DB]/30 hover:text-[#D1D5DB]/60 transition-colors duration-300 font-bold text-lg tracking-tight cursor-default select-none"
                        >
                            {logo}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
