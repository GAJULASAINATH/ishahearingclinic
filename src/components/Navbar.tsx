"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    // Pages with dark headers where we need white text initially
    const isDarkHeader = pathname === "/about" || pathname === "/services" || pathname === "/contact";

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const textColorClass = scrolled ? "text-slate-900" : (isDarkHeader ? "text-white" : "text-slate-900");
    const subTextColorClass = scrolled ? "text-slate-500" : (isDarkHeader ? "text-slate-300" : "text-slate-500");
    const hoverColorClass = scrolled ? "hover:text-blue-600" : (isDarkHeader ? "hover:text-blue-300" : "hover:text-blue-600");
    const underlineClass = scrolled ? "bg-blue-600" : (isDarkHeader ? "bg-blue-300" : "bg-blue-600");

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out font-sans",
                scrolled ? "bg-white/90 backdrop-blur-xl border-b border-white/20 shadow-sm py-4" : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 z-50 group">
                    <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center font-serif font-bold text-xl shadow-lg group-hover:rotate-12 transition-transform",
                        scrolled ? "bg-slate-900 text-white" : (isDarkHeader ? "bg-white text-slate-900" : "bg-slate-900 text-white")
                    )}>
                        I
                    </div>
                    <div>
                        <span className={cn(
                            "block text-xl font-serif font-bold leading-none transition-colors",
                            textColorClass
                        )}>
                            ISHA
                        </span>
                        <span className={cn(
                            "block text-[10px] font-medium tracking-[0.2em] uppercase transition-colors",
                            subTextColorClass
                        )}>
                            Hearing Clinic
                        </span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    "relative text-sm font-medium transition-colors group py-2",
                                    textColorClass,
                                    hoverColorClass
                                )}
                            >
                                {link.name}
                                <span className={cn(
                                    "absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full",
                                    underlineClass
                                )} />
                            </Link>
                        ))}
                    </div>

                    <div className={cn("flex items-center gap-4 pl-4 border-l transition-colors", scrolled ? "border-slate-200" : (isDarkHeader ? "border-white/20" : "border-slate-200"))}>
                        <Link
                            href="/login"
                            className={cn(
                                "p-2 rounded-full transition-colors",
                                scrolled ? "hover:bg-slate-100 text-slate-600" : (isDarkHeader ? "hover:bg-white/10 text-white" : "hover:bg-slate-100 text-slate-600")
                            )}
                        >
                            <User size={20} />
                        </Link>
                        <Link
                            href="/contact"
                            className={cn(
                                "flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg active:scale-95",
                                scrolled
                                    ? "bg-slate-900 text-white hover:bg-blue-700 shadow-slate-900/10"
                                    : (isDarkHeader
                                        ? "bg-white text-slate-900 hover:bg-slate-100 shadow-black/20"
                                        : "bg-slate-900 text-white hover:bg-blue-700 shadow-slate-900/10")
                            )}
                        >
                            <Phone size={16} />
                            <span>Book Visit</span>
                        </Link>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className={cn("md:hidden z-50 p-2 transition-colors", isOpen ? "text-slate-900" : textColorClass)}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, x: "100%" }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 md:hidden"
                        >
                            <div className="flex flex-col items-center gap-6">
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 + i * 0.1 }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsOpen(false)}
                                            className="text-4xl font-serif font-medium text-slate-900 hover:text-blue-600 transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <Link
                                    href="/contact"
                                    onClick={() => setIsOpen(false)}
                                    className="px-8 py-3 bg-blue-600 text-white rounded-full text-lg font-medium shadow-xl hover:bg-blue-700 transition-colors"
                                >
                                    Book Appointment
                                </Link>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
}
