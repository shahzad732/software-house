import { LayoutDashboard, Building2, ShoppingCart, GraduationCap, HeartPulse, BarChart3 } from "lucide-react";

const solutions = [
    { icon: <LayoutDashboard className="w-5 h-5" />, title: "SaaS Platforms", description: "Multi-tenant SaaS with subscription billing, analytics, and enterprise SSO." },
    { icon: <Building2 className="w-5 h-5" />, title: "Enterprise Systems", description: "ERP, CRM, and custom enterprise tools with integrations." },
    { icon: <ShoppingCart className="w-5 h-5" />, title: "eCommerce Ecosystems", description: "Shopify, WooCommerce & custom storefronts with payment gateways." },
    { icon: <GraduationCap className="w-5 h-5" />, title: "Education Technology", description: "LMS platforms, virtual classrooms, and student engagement tools." },
    { icon: <HeartPulse className="w-5 h-5" />, title: "Healthcare & FinTech", description: "HIPAA-compliant systems, telemedicine, and secure financial platforms." },
    { icon: <BarChart3 className="w-5 h-5" />, title: "Data & Analytics Platforms", description: "Real-time dashboards, ETL pipelines, and business intelligence tools." },
];

export default function SolutionsSection() {
    return (
        <section className="section-padding bg-[#111827]">
            <div className="max-w-7xl mx-auto container-padding">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left */}
                    <div>
                        <p className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-3">
                            Solutions & Expertise
                        </p>
                        <h2 className="text-2xl sm:text-4xl font-bold text-white mb-6">
                            Engineering solutions that{" "}
                            <span className="gradient-text">power modern businesses</span>
                        </h2>
                        <p className="text-[#D1D5DB] text-lg mb-8 leading-relaxed">
                            We have deep expertise across diverse verticals — delivering solutions that are reliable, scalable, and built to last.
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="h-1 w-16 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] rounded-full" />
                            <div className="h-1 w-8 bg-[#1F2937] rounded-full" />
                            <div className="h-1 w-4 bg-[#1F2937] rounded-full" />
                        </div>
                    </div>

                    {/* Right Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {solutions.map((s) => (
                            <div
                                key={s.title}
                                className="bg-[#1F2937] border border-white/5 rounded-xl p-5 card-hover group"
                            >
                                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#2563EB]/20 to-[#06B6D4]/20 border border-[#2563EB]/20 flex items-center justify-center text-[#06B6D4] mb-3 group-hover:from-[#2563EB]/30 group-hover:to-[#06B6D4]/30 transition-all">
                                    {s.icon}
                                </div>
                                <h3 className="text-white font-semibold text-sm mb-2">{s.title}</h3>
                                <p className="text-[#6B7280] text-xs leading-relaxed">{s.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
