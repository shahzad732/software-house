"use client";
import { useState } from "react";
import type { Metadata } from "next";
import { Plus, Minus } from "lucide-react";

const faqs = [
    { q: "How long does it take to build a project?", a: "Timelines vary based on complexity. A basic web app or MVP typically takes 4–8 weeks. Enterprise platforms or complex SaaS products can range from 3–6 months. We'll give you an accurate timeline during our free scoping call." },
    { q: "How do you communicate throughout the project?", a: "We work in 2-week sprints with daily standups via Slack or Teams. You'll have a dedicated project manager and direct access to your development team. We use tools like Jira, Notion, and Figma for full transparency." },
    { q: "Do you sign NDAs?", a: "Absolutely. We sign mutual NDAs before discussing any project details. All your IP, data, and business logic is 100% confidential and transferred to you upon project completion." },
    { q: "Do you offer post-launch support?", a: "Yes. All projects include a 30-day post-launch bug-fix warranty. We also offer ongoing maintenance & support packages ranging from basic monitoring to full dedicated support teams." },
    { q: "What technologies do you specialise in?", a: "Our primary stack is Next.js (React), Node.js, MongoDB, and AWS for cloud. We also work with Firebase, PostgreSQL, React Native, Python for ML, Shopify, and WordPress — among others." },
    { q: "Can you work with our existing codebase?", a: "Yes. We frequently take over existing projects for modernisation, bug fixing, or adding new features. We'll conduct a thorough code review before starting." },
    { q: "How is pricing structured?", a: "We offer three engagement models: fixed-price project-based, dedicated monthly teams, and staff augmentation. Pricing varies by scope and team size — see our Pricing page for details." },
    { q: "Do you work with startups or only enterprises?", a: "Both. We work with early-stage startups building their first MVP, Series-A scaleups adding engineering capacity, and global enterprises modernising legacy systems. We adapt to your stage and needs." },
    { q: "Are you available for international client time zones?", a: "Yes. Our team works flexible hours to overlap with client time zones in the UK, US, Europe, UAE, and beyond. Most of our clients are international." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="bg-[#1F2937] border border-white/5 rounded-xl overflow-hidden card-hover">
            <button
                className="w-full flex items-center justify-between p-6 text-left group"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
            >
                <span className="text-white font-medium pr-4 group-hover:text-[#06B6D4] transition-colors">{q}</span>
                {open ? <Minus className="w-4 h-4 text-[#06B6D4] shrink-0" /> : <Plus className="w-4 h-4 text-[#6B7280] shrink-0 group-hover:text-[#06B6D4] transition-colors" />}
            </button>
            {open && (
                <div className="px-6 pb-6 border-t border-white/5 pt-4">
                    <p className="text-[#D1D5DB] text-sm leading-relaxed">{a}</p>
                </div>
            )}
        </div>
    );
}

export default function FAQPage() {
    return (
        <div>
            <div className="bg-[#111827] py-20 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="relative max-w-7xl mx-auto container-padding text-center">
                    <p className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-4">FAQ</p>
                    <h1 className="text-3xl sm:text-5xl font-bold text-white mb-6">
                        Frequently Asked <span className="gradient-text">Questions</span>
                    </h1>
                    <p className="text-[#D1D5DB] text-xl max-w-xl mx-auto">
                        Everything you need to know before starting your project.
                    </p>
                </div>
            </div>
            <div className="bg-[#0B0F19] py-20">
                <div className="max-w-3xl mx-auto container-padding space-y-3">
                    {faqs.map((faq) => (
                        <FAQItem key={faq.q} q={faq.q} a={faq.a} />
                    ))}
                </div>
            </div>
        </div>
    );
}
