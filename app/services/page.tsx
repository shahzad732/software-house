import type { Metadata } from "next";
import { Code2, Smartphone, Cloud, Palette, Brain, ShieldCheck, Layers, Database, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Services",
    description: "Custom software development, web & mobile apps, cloud, AI, and DevOps services for startups and enterprises.",
};

const services = [
    {
        id: "custom",
        icon: <Code2 className="w-8 h-8" />,
        title: "Custom Software Development",
        description: "We architect and build bespoke software solutions tailored to your exact business requirements. From complex business logic to custom integrations — we deliver scalable, maintainable codebases.",
        features: ["Requirements analysis & system design", "Scalable backend architecture", "API & microservices development", "Legacy system modernization", "Database design & optimization"],
        color: "from-[#2563EB] to-[#1D4ED8]",
    },
    {
        id: "web-mobile",
        icon: <Smartphone className="w-8 h-8" />,
        title: "Web & Mobile Engineering",
        description: "Beautiful, performant web and mobile applications that delight users. We build across platforms using modern frameworks while optimizing for speed and accessibility.",
        features: ["Next.js & React web apps", "React Native mobile apps", "Progressive Web Apps (PWA)", "Cross-platform development", "Performance & SEO optimization"],
        color: "from-[#06B6D4] to-[#0891B2]",
    },
    {
        id: "saas",
        icon: <Layers className="w-8 h-8" />,
        title: "SaaS Platform Development",
        description: "End-to-end SaaS product development from MVP to enterprise scale. We handle multi-tenancy, subscription billing, analytics, and everything in between.",
        features: ["Multi-tenant architecture", "Subscription billing (Stripe)", "User onboarding flows", "Role-based access control", "Analytics & reporting dashboards"],
        color: "from-[#7C3AED] to-[#6D28D9]",
    },
    {
        id: "cloud",
        icon: <Cloud className="w-8 h-8" />,
        title: "Cloud & DevOps",
        description: "Cloud-native infrastructure, CI/CD pipelines, and DevOps culture that keeps your systems running 24/7 with zero downtime deployments.",
        features: ["AWS, GCP, Azure architecture", "Kubernetes & Docker orchestration", "CI/CD pipeline setup", "Infrastructure as Code (Terraform)", "Cost optimization & monitoring"],
        color: "from-[#0EA5E9] to-[#0284C7]",
    },
    {
        id: "design",
        icon: <Palette className="w-8 h-8" />,
        title: "UI/UX & Product Design",
        description: "Design-led product thinking that puts users first. We create design systems, prototypes, and pixel-perfect interfaces that convert.",
        features: ["User research & personas", "Wireframing & prototyping", "Design systems (Figma)", "Usability testing", "Brand identity & visual design"],
        color: "from-[#DB2777] to-[#BE185D]",
    },
    {
        id: "qa",
        icon: <ShieldCheck className="w-8 h-8" />,
        title: "QA & Test Automation",
        description: "Comprehensive quality assurance that catches bugs before users do. From automated unit tests to full E2E test suites.",
        features: ["Test strategy & planning", "Automated E2E testing (Playwright)", "API testing & load testing", "Security vulnerability assessment", "Performance benchmarking"],
        color: "from-[#D97706] to-[#B45309]",
    },
    {
        id: "ai",
        icon: <Brain className="w-8 h-8" />,
        title: "Data Engineering & AI Solutions",
        description: "Unlock the power of your data with ML models, intelligent automation, and real-time analytics platforms.",
        features: ["Machine learning model development", "Data pipeline & ETL architecture", "Natural language processing", "Predictive analytics", "AI chatbots & recommendation engines"],
        color: "from-[#059669] to-[#047857]",
    },
];

export default function ServicesPage() {
    return (
        <div>
            {/* Hero */}
            <div className="bg-[#111827] py-20 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="relative max-w-7xl  mx-auto container-padding text-center">
                    <p className="text-[#06B6D4] text-sm font-semibold  uppercase tracking-widest mb-4">What We Build</p>
                    <h1 className="text-3xl sm:text-5xl font-bold text-white mb-6">
                        End-to-End <span className="gradient-text">Software Services</span>
                    </h1>
                    <p className="text-[#D1D5DB] text-xl max-w-2xl mx-auto">
                        From initial idea to production, we cover every layer of your tech stack.
                    </p>
                </div>
            </div>

            {/* Services List */}
            <div className="bg-[#0B0F19] py-20">
                <div className="max-w-7xl mx-auto container-padding space-y-16">
                    {services.map((service, idx) => (
                        <div
                            key={service.id}
                            id={service.id}
                            className={`grid md:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? "md:[direction:rtl]" : ""}`}
                        >
                            <div className={idx % 2 === 1 ? "[direction:ltr]" : ""}>
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-6`}>
                                    {service.icon}
                                </div>
                                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{service.title}</h2>
                                <p className="text-[#D1D5DB] leading-relaxed mb-6">{service.description}</p>
                                <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white font-semibold rounded-xl hover:opacity-90 transition-all">
                                    Get Started <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                            <div className={idx % 2 === 1 ? "[direction:ltr]" : ""}>
                                <div className="bg-[#1F2937] border border-white/5 rounded-2xl p-8">
                                    <h3 className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-5">What's Included</h3>
                                    <ul className="space-y-3">
                                        {service.features.map((f) => (
                                            <li key={f} className="flex items-start gap-3 text-[#D1D5DB] text-sm">
                                                <div className="w-5 h-5 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/30 flex items-center justify-center shrink-0 mt-0.5">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                                                </div>
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
