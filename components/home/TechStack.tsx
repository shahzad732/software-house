const techItems = [
    { label: "Next.js", icon: "▲", color: "#FFFFFF" },
    { label: "React", icon: "⚛", color: "#61DAFB" },
    { label: "Node.js", icon: "⬡", color: "#3C873A" },
    { label: "MongoDB", icon: "🍃", color: "#10AA50" },
    { label: "AWS", icon: "☁", color: "#FF9900" },
    { label: "Firebase", icon: "🔥", color: "#FFCA28" },
    { label: "Shopify", icon: "🛒", color: "#96BF48" },
    { label: "WordPress", icon: "W", color: "#21759B" },
    { label: "Docker", icon: "🐳", color: "#0DB7ED" },
    { label: "TypeScript", icon: "TS", color: "#3178C6" },
    { label: "GraphQL", icon: "◈", color: "#E10098" },
    { label: "Redis", icon: "●", color: "#DC382D" },
];

export default function TechStack() {
    return (
        <section className="section-padding bg-[#0B0F19]">
            <div className="max-w-7xl mx-auto container-padding">
                <div className="text-center mb-12">
                    <p className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-3">
                        Technology Stack
                    </p>
                    <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4">
                        Built with <span className="gradient-text">industry-leading</span> technologies
                    </h2>
                    <p className="text-[#D1D5DB] max-w-xl mx-auto">
                        We leverage the best tools in the ecosystem to build fast, scalable, and maintainable systems.
                    </p>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                    {techItems.map((tech) => (
                        <div
                            key={tech.label}
                            className="group bg-[#1F2937] border border-white/5 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 card-hover text-center"
                        >
                            <span
                                className="text-2xl font-bold transition-transform group-hover:scale-125 duration-300"
                                style={{ color: tech.color }}
                            >
                                {tech.icon}
                            </span>
                            <span className="text-[#D1D5DB] text-xs font-medium">{tech.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
