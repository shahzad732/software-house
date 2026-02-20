"use client";
import { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2 } from "lucide-react";

const services = [
    "Custom Software Development",
    "Web & Mobile Engineering",
    "SaaS Platform Development",
    "Cloud & DevOps",
    "UI/UX & Product Design",
    "Data & AI Solutions",
    "Other",
];

export default function ContactPage() {
    const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", service: "", message: "", budget: "" });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMsg("");
        try {
            const res = await fetch("http://localhost:5000/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (data.success) {
                setStatus("success");
                setForm({ name: "", email: "", company: "", phone: "", service: "", message: "", budget: "" });
            } else {
                setStatus("error");
                setErrorMsg(data.message || "Something went wrong.");
            }
        } catch {
            setStatus("error");
            setErrorMsg("Could not connect to server. Please try WhatsApp or email directly.");
        }
    };

    return (
        <div>
            {/* Hero */}
            <div className="bg-[#111827] py-20 relative overflow-hidden">
                <div className="absolute inset-0 grid-bg opacity-40" />
                <div className="relative max-w-7xl mx-auto container-padding text-center">
                    <p className="text-[#06B6D4] text-sm font-semibold uppercase tracking-widest mb-4">Get In Touch</p>
                    <h1 className="text-3xl sm:text-5xl font-bold text-white mb-6">
                        Let's start a <span className="gradient-text">conversation</span>
                    </h1>
                    <p className="text-[#D1D5DB] text-xl max-w-xl mx-auto">
                        Tell us about your project and we'll respond within 24 hours.
                    </p>
                </div>
            </div>

            <div className="bg-[#0B0F19] py-20">
                <div className="max-w-7xl mx-auto container-padding">
                    <div className="grid lg:grid-cols-3 gap-12">
                        {/* Contact Info */}
                        <div className="lg:col-span-1 space-y-6">
                            {[
                                { icon: <Mail className="w-5 h-5" />, label: "Email", value: "hello@nexaforge.io", href: "mailto:hello@nexaforge.io" },
                                { icon: <Phone className="w-5 h-5" />, label: "Phone", value: "+92 300 000 0000", href: "tel:+923000000000" },
                                { icon: <MapPin className="w-5 h-5" />, label: "Location", value: "Lahore, Pakistan · Remote Worldwide", href: "#" },
                            ].map((item) => (
                                <a key={item.label} href={item.href} className="flex items-start gap-4 bg-[#1F2937] border border-white/5 rounded-xl p-5 card-hover group">
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#2563EB]/20 to-[#06B6D4]/20 border border-[#2563EB]/20 flex items-center justify-center text-[#06B6D4] shrink-0 group-hover:scale-110 transition-transform">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <div className="text-[#6B7280] text-xs mb-1">{item.label}</div>
                                        <div className="text-white text-sm font-medium">{item.value}</div>
                                    </div>
                                </a>
                            ))}

                            {/* WhatsApp CTA */}
                            <a
                                href="https://wa.me/923000000000?text=Hi%20NexaForge!%20I%20have%20a%20project%20I'd%20like%20to%20discuss."
                                target="_blank"
                                rel="noopener noreferrer"
                                id="whatsapp-cta"
                                className="flex items-center gap-3 w-full bg-[#10B981]/10 border border-[#10B981]/20 text-[#10B981] rounded-xl p-5 font-semibold hover:bg-[#10B981]/20 transition-all duration-300 card-hover"
                            >
                                <MessageCircle className="w-5 h-5" />
                                Message us on WhatsApp
                                <span className="ml-auto text-xs">Fastest response</span>
                            </a>

                            {/* Map placeholder */}
                            <div className="bg-[#1F2937] border border-white/5 rounded-xl overflow-hidden h-40 flex items-center justify-center">
                                <div className="text-center text-[#6B7280]">
                                    <MapPin className="w-8 h-8 mx-auto mb-2 text-[#2563EB]" />
                                    <p className="text-sm">Lahore, Pakistan</p>
                                    <p className="text-xs mt-1">Serving clients globally</p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-2">
                            <div className="bg-[#1F2937] border border-white/5 rounded-2xl p-8">
                                {status === "success" ? (
                                    <div className="text-center py-12">
                                        <CheckCircle2 className="w-16 h-16 text-[#10B981] mx-auto mb-4" />
                                        <h3 className="text-white text-2xl font-bold mb-2">Message Sent!</h3>
                                        <p className="text-[#D1D5DB]">We'll get back to you within 24 hours. Check your email inbox.</p>
                                    </div>
                                ) : (
                                    <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-[#D1D5DB] text-sm mb-2" htmlFor="name">Full Name *</label>
                                                <input id="name" name="name" type="text" required value={form.name} onChange={handleChange}
                                                    className="w-full bg-[#0B0F19] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-[#2563EB] transition-colors text-sm"
                                                    placeholder="John Smith" />
                                            </div>
                                            <div>
                                                <label className="block text-[#D1D5DB] text-sm mb-2" htmlFor="email">Email Address *</label>
                                                <input id="email" name="email" type="email" required value={form.email} onChange={handleChange}
                                                    className="w-full bg-[#0B0F19] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-[#2563EB] transition-colors text-sm"
                                                    placeholder="john@company.com" />
                                            </div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-[#D1D5DB] text-sm mb-2" htmlFor="company">Company</label>
                                                <input id="company" name="company" type="text" value={form.company} onChange={handleChange}
                                                    className="w-full bg-[#0B0F19] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-[#2563EB] transition-colors text-sm"
                                                    placeholder="Acme Corp" />
                                            </div>
                                            <div>
                                                <label className="block text-[#D1D5DB] text-sm mb-2" htmlFor="phone">Phone</label>
                                                <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange}
                                                    className="w-full bg-[#0B0F19] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-[#2563EB] transition-colors text-sm"
                                                    placeholder="+1 555 000 0000" />
                                            </div>
                                        </div>
                                        <div className="grid sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-[#D1D5DB] text-sm mb-2" htmlFor="service">Service Needed</label>
                                                <select id="service" name="service" value={form.service} onChange={handleChange}
                                                    className="w-full bg-[#0B0F19] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#2563EB] transition-colors text-sm appearance-none">
                                                    <option value="">Select a service</option>
                                                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-[#D1D5DB] text-sm mb-2" htmlFor="budget">Budget Range</label>
                                                <select id="budget" name="budget" value={form.budget} onChange={handleChange}
                                                    className="w-full bg-[#0B0F19] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#2563EB] transition-colors text-sm appearance-none">
                                                    <option value="">Select budget</option>
                                                    <option>Under $1,000</option>
                                                    <option>$1,000 – $5,000</option>
                                                    <option>$5,000 – $20,000</option>
                                                    <option>$20,000 – $50,000</option>
                                                    <option>$50,000+</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-[#D1D5DB] text-sm mb-2" htmlFor="message">Project Details *</label>
                                            <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange}
                                                className="w-full bg-[#0B0F19] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-[#2563EB] transition-colors text-sm resize-none"
                                                placeholder="Describe your project, goals, and timeline..." />
                                        </div>
                                        {status === "error" && (
                                            <div className="bg-[#EF4444]/10 border border-[#EF4444]/20 rounded-xl p-4 text-[#EF4444] text-sm">{errorMsg}</div>
                                        )}
                                        <button
                                            type="submit"
                                            id="contact-submit"
                                            disabled={status === "loading"}
                                            className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white font-semibold rounded-xl hover:opacity-90 hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {status === "loading" ? "Sending..." : <><Send className="w-4 h-4" /> Send Message</>}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
