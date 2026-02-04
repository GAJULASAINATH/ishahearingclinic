"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProductShowcase() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <section ref={ref} className="py-24 bg-slate-950 relative overflow-hidden text-white">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/30 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-900/20 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Product Image */}
                    <motion.div
                        style={{ y }}
                        className="flex-1 relative w-full max-w-xl mx-auto lg:mx-0"
                    >
                        {/* Glowing effect behind product */}
                        <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-3xl scale-75 animate-pulse" />

                        {/* Using the invisible hearing aid image */}
                        <div className="relative z-10 drop-shadow-2xl hover:scale-105 transition-transform duration-700 ease-out">
                            <Image
                                src="/raw_images/Invicible-hearing-aid.png"
                                alt="Invisible Hearing Aid"
                                width={800}
                                height={800}
                                className="w-full h-auto object-contain"
                            />
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 text-left"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-blue-900/50 border border-blue-700/50 text-blue-300 text-xs font-bold tracking-widest uppercase mb-6">
                            Featured Product
                        </span>

                        <h2 className="text-4xl md:text-6xl font-serif font-medium mb-6 leading-tight">
                            Invisible Design, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">Unbeatable Clarity.</span>
                        </h2>

                        <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
                            Experience the next generation of hearing technology. Our invisible-in-the-canal hearing aids provide pristine sound quality while remaining completely discreet. You'll forget you're wearing them.
                        </p>

                        <div className="flex flex-wrap gap-4 mb-10">
                            <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl min-w-[140px]">
                                <p className="text-blue-400 font-bold text-2xl mb-1">100%</p>
                                <p className="text-slate-500 text-sm">Digital Clarity</p>
                            </div>
                            <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl min-w-[140px]">
                                <p className="text-teal-400 font-bold text-2xl mb-1">0%</p>
                                <p className="text-slate-500 text-sm">Visible Bulk</p>
                            </div>
                            <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl min-w-[140px]">
                                <p className="text-indigo-400 font-bold text-2xl mb-1">24h</p>
                                <p className="text-slate-500 text-sm">Battery Life</p>
                            </div>
                        </div>

                        <Link href="/services" className="inline-flex items-center gap-3 bg-white text-slate-950 px-8 py-4 rounded-full font-bold hover:bg-slate-200 transition-colors group">
                            Discover More
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
