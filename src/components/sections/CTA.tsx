import Link from "next/link";
import { Phone, Calendar, ArrowRight } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-20 px-6">
            <div className="container mx-auto">
                <div className="group relative rounded-[2.5rem] bg-slate-900 overflow-hidden px-8 py-20 md:p-24 text-center shadow-2xl">

                    {/* Dynamic Background */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(30,58,138,0.4),_transparent_70%)]" />
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none group-hover:bg-blue-500/20 transition-colors duration-1000" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none group-hover:bg-teal-500/20 transition-colors duration-1000" />

                    {/* Noise Overlay */}
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] mix-blend-overlay pointer-events-none" />

                    <div className="relative z-10 max-w-4xl mx-auto">
                        <span className="inline-block py-1 px-3 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-300 text-xs font-bold tracking-widest uppercase mb-8 backdrop-blur-sm">
                            Ready to Listen?
                        </span>

                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium text-white mb-8 leading-none tracking-tight">
                            Reconnect with the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-teal-200 to-white">Symphony of Life.</span>
                        </h2>

                        <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                            Don't let hearing loss silence your world. Our experts are ready to guide you back to clarity with personalized care and advanced technology.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                            <Link
                                href="/contact"
                                className="group/btn relative inline-flex items-center justify-center gap-3 bg-white text-slate-900 px-10 py-5 rounded-full text-lg font-bold hover:bg-blue-50 transition-all shadow-xl hover:shadow-blue-900/20 hover:-translate-y-1 overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Book Your Visit <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                                </span>
                            </Link>

                            <a
                                href="tel:+918660497089"
                                className="inline-flex items-center justify-center gap-3 text-white px-8 py-5 rounded-full text-lg font-medium hover:bg-white/5 transition-colors border border-white/10 hover:border-white/20"
                            >
                                <Phone size={20} className="text-teal-400" />
                                <span>+91 866049 7089</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
