import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-slate-200 relative overflow-hidden pt-32 pb-12">
            {/* Watermark */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none opacity-[0.03] select-none">
                <span className="text-[20vw] font-serif font-bold text-white leading-none">ISHA</span>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-24 mb-20">

                    {/* Brand */}
                    <div className="lg:col-span-4">
                        <Link href="/" className="inline-block mb-8">
                            <span className="text-3xl font-serif font-bold text-white tracking-tight">Isha Hearing Clinic.</span>
                        </Link>
                        <p className="text-slate-400 leading-relaxed mb-8 max-w-sm">
                            Restoring the symphony of life through expert audiological care and advanced hearing solutions.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { icon: <Facebook size={20} />, href: "https://www.facebook.com/Ishahc21" },
                                { icon: <Instagram size={20} />, href: "https://www.instagram.com/ishahearingclinic" },
                                { icon: <Mail size={20} />, href: "mailto:ishahearingclinic@gmail.com" }
                            ].map((social, i) => (
                                <Link
                                    key={i}
                                    href={social.href}
                                    target="_blank"
                                    className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all duration-300"
                                >
                                    {social.icon}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className="lg:col-span-2">
                        <h4 className="font-serif text-lg text-white mb-8">Menu</h4>
                        <ul className="space-y-4">
                            {[
                                { name: "Home", href: "/" },
                                { name: "About Us", href: "/about" },
                                { name: "Services", href: "/services" },
                                { name: "Contact", href: "/contact" }
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="lg:col-span-3">
                        <h4 className="font-serif text-lg text-white mb-8">Services</h4>
                        <ul className="space-y-4">
                            {[
                                "Hearing Aid Fitting",
                                "Diagnostic Assessment",
                                "Tinnitus Management",
                                "Hearing Aid Repair"
                            ].map((item) => (
                                <li key={item}>
                                    <Link href="/services" className="text-slate-400 hover:text-white transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact - Compact */}
                    <div className="lg:col-span-3">
                        <h4 className="font-serif text-lg text-white mb-8">Visit Us</h4>
                        <div className="space-y-6 text-sm">
                            <div className="group">
                                <h5 className="text-white font-medium mb-1 group-hover:text-blue-400 transition-colors">Rajajinagar (Main)</h5>
                                <p className="text-slate-400 leading-relaxed">No.79/A, 2nd Block, 19th Main, Rajajinagar, Bengaluru - 560010</p>
                            </div>
                            <div className="group">
                                <h5 className="text-white font-medium mb-1 group-hover:text-blue-400 transition-colors">Vijayanagar</h5>
                                <p className="text-slate-400 leading-relaxed">No. 49, CHBS, 2nd Stage, Vijayanagar, Bengaluru - 560040</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} Isha Hearing Clinic. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
