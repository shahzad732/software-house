import Link from "next/link";
import { Code2, Twitter, Linkedin, Github, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
    Services: [
        { label: "Custom Software", href: "/services#custom" },
        { label: "Web & Mobile", href: "/services#web-mobile" },
        { label: "SaaS Development", href: "/services#saas" },
        { label: "Cloud & DevOps", href: "/services#cloud" },
        { label: "UI/UX Design", href: "/services#design" },
        { label: "Data & AI", href: "/services#ai" },
    ],
    Company: [
        { label: "About Us", href: "/about" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Pricing", href: "/pricing" },
        { label: "Blog", href: "/blog" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact", href: "/contact" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-[#111827] border-t border-white/5">
            <div className="max-w-7xl mx-auto container-padding">
                {/* Main Footer */}
                <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#06B6D4] flex items-center justify-center">
                                <Code2 className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold">
                                <span className="text-white">Software </span>
                                <span className="gradient-text">House</span>
                            </span>
                        </Link>
                        <p className="text-[#6B7280] text-sm leading-relaxed max-w-sm mb-6">
                            We design, build, and scale world-class software solutions for startups and enterprises across the globe. Engineering excellence since 2019.
                        </p>
                        <div className="space-y-2 text-sm text-[#6B7280]">
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-[#2563EB] shrink-0" />
                                <span>Lahore, Pakistan · Remote Worldwide</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                                <span>+92 300 000 0000</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-[#2563EB] shrink-0" />
                                <span>hello@nexaforge.io</span>
                            </div>
                        </div>
                        {/* Social */}
                        <div className="flex items-center gap-3 mt-6">
                            {[
                                { icon: <Linkedin className="w-4 h-4" />, href: "#", label: "LinkedIn" },
                                { icon: <Twitter className="w-4 h-4" />, href: "#", label: "Twitter" },
                                { icon: <Github className="w-4 h-4" />, href: "#", label: "GitHub" },
                            ].map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    aria-label={s.label}
                                    className="w-9 h-9 rounded-lg bg-[#1F2937] border border-white/10 flex items-center justify-center text-[#6B7280] hover:text-white hover:border-[#2563EB] hover:bg-[#2563EB]/10 transition-all duration-200"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="text-white font-semibold text-sm mb-4">{category}</h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-[#6B7280] hover:text-[#06B6D4] text-sm transition-colors duration-200"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/5 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-[#6B7280] text-sm">
                        © {new Date().getFullYear()} Software House. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6 text-sm text-[#6B7280]">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
