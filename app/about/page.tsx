import type { Metadata } from "next";
import { Target, Eye, Users, Zap } from "lucide-react";

export const metadata: Metadata = {
    title: "About Us",
    description: "Learn about NexaForge — our story, mission, values, and the team behind enterprise-grade software solutions.",
};

const values = [
    { icon: <Target className="w-5 h-5" />, title: "Mission-Driven", description: "We exist to turn ambitious ideas into world-class software products." },
    { icon: <Eye className="w-5 h-5" />, title: "Radical Transparency", description: "No black boxes. You see every line of code, every decision, every milestone." },
    { icon: <Users className="w-5 h-5" />, title: "People First", description: "Great software is built by great people. We invest in our team and our clients." },
    { icon: <Zap className="w-5 h-5" />, title: "Agile Excellence", description: "Two-week sprints. Daily standups. Continuous improvement. Always." },
];

const team = [
    { name: "Ahmad Raza", role: "CEO & Co-founder", expertise: "15+ yrs · Full-stack Architecture", initial: "A" },
    { name: "Sara Khan", role: "CTO & Lead Architect", expertise: "12+ yrs · Cloud & Microservices", initial: "S" },
    { name: "Bilal Mahmood", role: "Head of Engineering", expertise: "10+ yrs · React & Node.js", initial: "B" },
    { name: "Zara Ahmed", role: "Head of Design", expertise: "8+ yrs · Product Design", initial: "Z" },
    { name: "Usman Ali", role: "DevOps Lead", expertise: "9+ yrs · AWS & Kubernetes", initial: "U" },
    { name: "Maria Siddiqui", role: "AI/ML Engineer", expertise: "7+ yrs · Machine Learning", initial: "M" },
];

export default function AboutPage() {
    return (
        <div>
            {/* Hero */}
            <div className="bg-[#111827] py-20 relative overflow-hidden flex flex-col items-center">
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="relative max-w-7xl w-full mx-auto container-padding flex flex-col items-center text-center">
                    <p className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-4 w-full text-center">Our Story</p>
                    <h1 className="text-3xl sm:text-5xl font-bold text-white mb-6 w-full text-center">
                        Engineering the future,<br />
                        <span className="gradient-text">one product at a time.</span>
                    </h1>
                    <p className="text-[#D1D5DB] text-lg max-w-2xl mx-auto w-full text-center">
                        Founded in 2019 in Lahore, Pakistan — NexaForge has grown from a 3-person startup into a globally recognized software engineering firm.
                    </p>
                </div>
            </div>

            {/* Story */}
            <div className="bg-[#0B0F19] py-20 w-full flex flex-col items-center">
                <div className="w-full max-w-5xl mx-auto container-padding flex flex-col items-center">
                    <div className="w-full flex flex-col items-center py-20">
                        <div className="bg-[#1F2937] border border-white/5 rounded-2xl p-8 sm:p-12 mb-12 max-w-3xl w-full flex flex-col items-center text-center shadow-2xl">
                            <h2 className="text-3xl font-bold text-white mb-6">How We Started</h2>
                            <p className="text-[#D1D5DB] text-lg leading-relaxed mb-6 w-full text-left">
                                NexaForge was born from a simple frustration: too many software agencies overpromised and underdelivered. Our founders — senior engineers from top-tier tech companies — wanted to prove that software consultancies could operate at the highest standards of engineering while remaining lean, honest, and deeply client-focused.
                            </p>
                            <p className="text-[#D1D5DB] text-lg leading-relaxed w-full text-center">
                                What started as a 3-person team taking freelance projects grew into a structured engineering firm — earning clients from the UK, US, UAE, and beyond through referrals and a proven track record of on-time, on-budget delivery.
                            </p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full max-w-4xl mb-16">
                        {[
                            { value: "2019", label: "Founded" },
                            { value: "50+", label: "Projects" },
                            { value: "20+", label: "Countries" },
                            { value: "98%", label: "Satisfaction" },
                        ].map((s) => (
                            <div key={s.label} className="bg-[#1F2937] border border-white/5 rounded-2xl p-6 text-center shadow-lg hover:scale-[1.02] transition-transform">
                                <div className="text-3xl font-bold gradient-text mb-2">{s.value}</div>
                                <div className="text-[#9CA3AF] font-medium">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Values */}
                <div className="max-w-7xl w-full mx-auto container-padding mb-20 flex flex-col items-center">
                    <h2 className="text-3xl font-bold text-white text-center mb-12 w-full">
                        Our <span className="gradient-text">Core Values</span>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                        {values.map((v) => (
                            <div key={v.title} className="bg-[#1F2937] border border-white/5 rounded-2xl p-6 card-hover group text-center">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2563EB]/20 to-[#06B6D4]/20 border border-[#2563EB]/20 flex items-center justify-center text-[#06B6D4] mx-auto mb-4 group-hover:scale-110 transition-transform">
                                    {v.icon}
                                </div>
                                <h3 className="text-white font-semibold mb-2">{v.title}</h3>
                                <p className="text-[#6B7280] text-sm">{v.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Team */}
                <div className="max-w-7xl w-full mx-auto container-padding flex flex-col items-center">
                    <h2 className="text-3xl font-bold text-white text-center mb-12 w-full">
                        Meet the <span className="gradient-text">Leadership Team</span>
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                        {team.map((member) => (
                            <div key={member.name} className="bg-[#1F2937] border border-white/5 rounded-2xl p-6 card-hover group flex flex-col items-center text-center">
                                <div className="flex flex-col items-center gap-4 mb-4">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] flex items-center justify-center text-white text-xl font-bold group-hover:scale-110 transition-transform">
                                        {member.initial}
                                    </div>
                                    <div>
                                        <div className="text-white font-semibold">{member.name}</div>
                                        <div className="text-[#06B6D4] text-sm">{member.role}</div>
                                    </div>
                                </div>
                                <p className="text-[#6B7280] text-sm">{member.expertise}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
