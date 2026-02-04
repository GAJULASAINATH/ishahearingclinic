"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function AboutHighlight() {
    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/50">
                            {/* Use the specific about team image */}
                            <Image
                                src="/about_page_images/WhatsApp-Image-2025-01-13-at-3.29.40-PM-1_cleanup-e1741775733380.png"
                                alt="Isha Hearing Clinic Team"
                                width={800}
                                height={600}
                                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700 bg-slate-50"
                            />

                            {/* Floating Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5, duration: 0.5 }}
                                className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs hidden md:block"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="bg-blue-100 p-3 rounded-full">
                                        <span className="text-3xl">👨‍⚕️</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 text-lg mb-1">Expert Care</h4>
                                        <p className="text-sm text-slate-600 leading-snug">
                                            Led by certified audiologists with over 20 years of combined experience.
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Decorative blob behind */}
                        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50 rounded-full blur-3xl opacity-60" />
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-blue-600 font-bold tracking-widest uppercase text-xs mb-4 block">About Us</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-medium text-slate-900 mb-6 leading-tight">
                            Compassionate Care, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">Advanced Technology.</span>
                        </h2>

                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            At Isha Hearing Clinic, we believe hearing is more than just a sense—it's your connection to the world. Our team combines clinical expertise with a personal touch to ensure every patient feels heard, understood, and cared for.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                            {[
                                "Certified Audiologists",
                                "State-of-the-art Equipment",
                                "Personalized Fittings",
                                "Lifetime Aftercare Support"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <CheckCircle2 size={20} className="text-teal-500 flex-shrink-0" />
                                    <span className="text-slate-700 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>

                        <Link href="/about" className="inline-flex items-center gap-2 text-blue-900 font-bold border-b-2 border-blue-900/20 hover:border-blue-900 transition-all pb-1 group">
                            Read Our Story
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
