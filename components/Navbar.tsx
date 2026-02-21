"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Code2, ChevronDown } from "lucide-react";

const navLinks = [
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About" },
    { href: "/pricing", label: "Pricing" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === "/";

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || !isHome
                ? "bg-[#0B0F19]/95 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20"
                : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto container-padding">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#2563EB] to-[#06B6D4] flex items-center justify-center glow-blue group-hover:scale-110 transition-transform duration-300">
                            <Code2 className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold">
                            <span className="text-white">Software </span>
                            <span className="gradient-text">House</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-4 xl:gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-5 py-2 text-[#D1D5DB] hover:text-[#06B6D4] text-base font-bold rounded-lg border border-transparent hover:border-[#06B6D4] hover:bg-[#06B6D4]/10 transition-all duration-300"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="hidden lg:flex items-center gap-3">
                        <Link
                            href="/contact"
                            className="px-5 py-2.5 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white text-sm font-semibold rounded-xl hover:opacity-90 hover:scale-105 transition-all duration-300 glow-blue"
                        >
                            Start Your Project
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        id="mobile-menu-btn"
                        className="lg:hidden p-2 text-[#D1D5DB] hover:text-white"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`lg:hidden transition-all duration-300 overflow-hidden ${isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="bg-[#111827]/95 backdrop-blur-xl border-t border-white/5 px-4 py-4 space-y-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="block px-4 py-3 text-[#D1D5DB] hover:text-[#06B6D4] hover:bg-[#06B6D4]/10 border border-transparent hover:border-[#06B6D4] rounded-xl transition-all duration-200 text-base font-bold"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href="/contact"
                        className="block mt-3 px-4 py-3 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white text-sm font-semibold rounded-xl text-center"
                        onClick={() => setIsOpen(false)}
                    >
                        Start Your Project
                    </Link>
                </div>
            </div>
        </nav>
    );
}
