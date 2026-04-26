"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Partners", href: "#partners" },
    { label: "Testimonials", href: "#testimonials" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-300 ${scrolled
                ? "bg-white shadow-md py-3"
                : "bg-blue-950 py-5 border-b border-white/10"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
                        <span className="text-white font-bold text-sm">A</span>
                    </div>
                    <span className={`text-xl font-bold font-outfit transition-colors ${scrolled ? "text-gray-900" : "text-white"}`}>
                        Accredian <span className="text-blue-600">Enterprise</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className={`relative py-1 font-medium transition-colors group ${scrolled ? "text-gray-600 hover:text-blue-600" : "text-blue-100 hover:text-white"}`}
                        >
                            {link.label}
                            <span className={`absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${scrolled ? "bg-blue-600" : "bg-white"}`}></span>
                        </a>
                    ))}
                </nav>

                {/* CTA Button */}
                <div className="hidden md:block">
                    <a
                        href="#contact"
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-all active:scale-95 shadow-sm hover:shadow-md"
                    >
                        Talk to an Expert
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden flex flex-col gap-1.5 p-2"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span className={`block w-6 h-0.5 bg-gray-700 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
                    <span className={`block w-6 h-0.5 bg-gray-700 transition-all ${menuOpen ? "opacity-0" : ""}`} />
                    <span className={`block w-6 h-0.5 bg-gray-700 transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
                </button>
            </div >

            {/* Mobile Menu */}
            {
                menuOpen && (
                    <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-gray-700 font-medium"
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.label}
                            </a>
                        ))}

                        <a
                            href="#contact"
                            className="bg-blue-600 hover:bg-blue-700 text-white text-center font-semibold px-5 py-2.5 rounded-lg transition-all active:scale-95"
                            onClick={() => setMenuOpen(false)}
                        >
                            Talk to an Expert
                        </a>
                    </div>
                )}
        </header>
    );
}