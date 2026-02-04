"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import ServicesOverview from "@/components/sections/ServicesOverview";
import CTA from "@/components/sections/CTA";

export default function ServicesPage() {
    return (
        <div className="bg-slate-50">
            {/* Premium Header */}
            <section className="relative bg-slate-950 text-white py-32 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] pointer-events-none mix-blend-overlay" />
                <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-teal-600/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none translate-y-1/2 translate-x-1/2" />
                <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none -translate-x-1/2 -translate-y-1/2" />

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center justify-center gap-2 mb-6">
                            <Sparkles className="text-yellow-400 w-5 h-5" />
                            <span className="text-blue-300 text-sm font-bold tracking-widest uppercase">World-Class Care</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-serif font-medium mb-8 leading-tight">
                            Comprehensive <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-teal-200 to-white">Hearing Solutions.</span>
                        </h1>
                        <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">
                            From advanced diagnostics to the latest hearing aid technology, we offer a full spectrum of audiological services designed for your unique needs.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Services Grid */}
            <ServicesOverview />

            {/* Detailed Process Section */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <div className="w-full md:w-1/2 relative">
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                <Image
                                    src="/about_page_images/WhatsApp-Image-2025-01-13-at-3.29.41-PM.jpeg"
                                    alt="Hearing Consultation"
                                    width={600}
                                    height={800}
                                    className="w-full h-auto object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="glass p-4 rounded-xl border border-white/20">
                                        <p className="text-white font-serif italic text-lg">"The right diagnosis is the first step to better hearing."</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2">
                            <span className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-2 block">Our Process</span>
                            <h2 className="text-4xl font-serif font-medium text-slate-900 mb-8">Four Steps to <br />Crystal Clear Sound.</h2>

                            <div className="space-y-8">
                                {[
                                    { title: "Consultation", desc: "We begin with a detailed discussion about your lifestyle and hearing needs." },
                                    { title: "Assessment", desc: "State-of-the-art audiometry tests to precisely map your hearing profile." },
                                    { title: "Selection", desc: "Choosing the perfect device from top brands like Phonak, Signia, and Widex." },
                                    { title: "Fitting & Aftercare", desc: "Custom fitting ensuring comfort, followed by lifetime support." }
                                ].map((step, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-900 font-bold border border-slate-200">
                                            {i + 1}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                                            <p className="text-slate-500 leading-relaxed">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <CTA />
        </div>
    );
}
