"use client";

import { motion } from "framer-motion";
import { Star, Quote, MessageCircle } from "lucide-react";

const testimonials = [
    {
        name: "Sathish Y",
        rating: 5,
        text: "Very recently visited the clinic in Rajajinagar, staffs are very friendly & they do explain the issue very patiently. Very professional & they are providing quality service at very affordable prices.",
        location: "Rajajinagar",
        initial: "S"
    },
    {
        name: "Siddalingaiah N V",
        rating: 5,
        text: "Very good hospitality. The doctor was very knowledgeable and explained everything clearly. Highly recommended for anyone looking for hearing solutions.",
        location: "Bengaluru",
        initial: "N"
    },
    {
        name: "Anand Kumar",
        rating: 5,
        text: "Excellent service and post-sale support. The hearing aid fitting was perfect and has improved my father's quality of life significantly.",
        location: "Vijayanagar",
        initial: "A"
    }
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] pointer-events-none mix-blend-overlay" />

            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-teal-600/20 rounded-full blur-[100px] mix-blend-screen translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-xl">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="inline-block py-1 px-3 rounded-full bg-slate-800 border border-slate-700 text-blue-400 text-xs font-bold tracking-widest uppercase mb-4"
                        >
                            Social Proof
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl font-serif font-medium"
                        >
                            Trusted by <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">Families.</span>
                        </motion.h2>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center gap-4 bg-slate-800/50 backdrop-blur-md p-4 rounded-2xl border border-slate-700"
                    >
                        <div className="flex -space-x-3">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-400 border-2 border-slate-900 flex items-center justify-center text-slate-900 font-bold text-xs">
                                    {String.fromCharCode(64 + i)}
                                </div>
                            ))}
                        </div>
                        <div>
                            <div className="flex text-yellow-400 gap-0.5">
                                {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" size={14} />)}
                            </div>
                            <span className="text-sm text-slate-400 font-medium">4.9/5 from 100+ Reviews</span>
                        </div>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group relative p-8 rounded-3xl bg-slate-800/40 backdrop-blur-sm border border-slate-700 hover:bg-slate-800/60 hover:border-slate-600 transition-all duration-300"
                        >
                            <Quote className="absolute top-8 right-8 text-slate-700 group-hover:text-blue-500/50 transition-colors w-12 h-12" />

                            <div className="flex items-center gap-1 mb-6 text-yellow-500">
                                {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>

                            <p className="text-slate-300 mb-8 leading-relaxed relative z-10">
                                "{t.text}"
                            </p>

                            <div className="flex items-center gap-4 mt-auto">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                                    {t.initial}
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-white font-serif">{t.name}</h4>
                                    <p className="text-sm text-slate-400">{t.location}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
