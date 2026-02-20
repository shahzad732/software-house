import Link from "next/link";
import { Code2, Smartphone, Cloud, Palette, Brain, ShieldCheck, ArrowRight } from "lucide-react";

const services = [
    {
        icon: <Code2 className="w-6 h-6" />,
        title: "Custom Software Development",
        description: "Bespoke software solutions engineered for your unique business needs, built with scalability and performance at the core.",
        color: "from-[#2563EB] to-[#1D4ED8]",
        href: "/services#custom",
    },
    {
        icon: <Smartphone className="w-6 h-6" />,
        title: "Web & Mobile Applications",
        description: "Cross-platform web and mobile apps that deliver exceptional user experiences across all devices and platforms.",
        color: "from-[#06B6D4] to-[#0891B2]",
        href: "/services#web-mobile",
    },
    {
        icon: <Cloud className="w-6 h-6" />,
        title: "Cloud & DevOps Solutions",
        description: "Cloud architecture, CI/CD pipelines, and infrastructure automation that powers high-availability systems.",
        color: "from-[#7C3AED] to-[#6D28D9]",
        href: "/services#cloud",
    },
    {
        icon: <Palette className="w-6 h-6" />,
        title: "UI/UX & Product Design",
        description: "Design systems and user experiences that convert visitors into customers and users into advocates.",
        color: "from-[#DB2777] to-[#BE185D]",
        href: "/services#design",
    },
    {
        icon: <Brain className="w-6 h-6" />,
        title: "Data & AI Solutions",
        description: "Machine learning models, data pipelines, and intelligent automation that give your business a competitive edge.",
        color: "from-[#059669] to-[#047857]",
        href: "/services#ai",
    },
    {
        icon: <ShieldCheck className="w-6 h-6" />,
        title: "Quality Assurance & Testing",
        description: "Comprehensive QA strategies including automated testing, performance testing, and security audits.",
        color: "from-[#D97706] to-[#B45309]",
        href: "/services#qa",
    },
];

export default function ServicesSection() {
    return (
        <section className="section-padding bg-[#0B0F19]">
            <div className="max-w-7xl mx-auto container-padding">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-3">
                        What We Do
                    </p>
                    <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                        Services Built for{" "}
                        <span className="gradient-text">Engineering Excellence</span>
                    </h2>
                    <p className="text-[#D1D5DB] text-lg max-w-2xl mx-auto">
                        From concept to launch and beyond — we deliver comprehensive software solutions that drive growth.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service) => (
                        <Link
                            key={service.title}
                            href={service.href}
                            className="group bg-[#1F2937] border border-white/5 rounded-2xl p-6 card-hover cursor-pointer"
                        >
                            <div
                                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-300`}
                            >
                                {service.icon}
                            </div>
                            <h3 className="text-white font-semibold text-lg mb-3 group-hover:text-[#06B6D4] transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-[#6B7280] text-sm leading-relaxed mb-4">
                                {service.description}
                            </p>
                            <div className="flex items-center gap-1 text-[#2563EB] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                Learn more <ArrowRight className="w-4 h-4" />
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="text-center mt-10">
                    <Link
                        href="/services"
                        className="inline-flex items-center gap-2 px-6 py-3 border border-[#2563EB]/40 text-[#2563EB] rounded-xl hover:bg-[#2563EB]/10 transition-all duration-300 font-medium"
                    >
                        View All Services <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
