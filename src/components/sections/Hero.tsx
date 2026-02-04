"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from "framer-motion";
import { ArrowRight, Star, Play, Activity } from "lucide-react";

export default function Hero() {
    const ref = useRef<HTMLDivElement>(null);

    // Mouse Parallax Logic
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = ({ clientX, clientY }: React.MouseEvent) => {
        const { left, top, width, height } = ref.current?.getBoundingClientRect() || { left: 0, top: 0, width: 0, height: 0 };
        const x = (clientX - left) / width - 0.5;
        const y = (clientY - top) / height - 0.5;
        mouseX.set(x);
        mouseY.set(y);
    };

    return (
        <section
            ref={ref}
            onMouseMove={handleMouseMove}
            className="relative min-h-screen flex items-center overflow-hidden bg-slate-50 pt-20"
        >
            {/* Premium Background System */}
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
                {/* Noise Texture */}
                <div className="absolute inset-0 opacity-[0.03] z-10 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

                {/* Alive Auroras */}
                <motion.div
                    style={{ x: useTransform(mouseX, [-0.5, 0.5], [20, -20]), y: useTransform(mouseY, [-0.5, 0.5], [20, -20]) }}
                    className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] bg-blue-200/40 rounded-full blur-[100px] mix-blend-multiply"
                />
                <motion.div
                    style={{ x: useTransform(mouseX, [-0.5, 0.5], [-30, 30]), y: useTransform(mouseY, [-0.5, 0.5], [-30, 30]) }}
                    className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-teal-200/40 rounded-full blur-[80px] mix-blend-multiply"
                />
                <div className="absolute top-[20%] left-[20%] w-[30vh] h-[30vh] bg-amber-100/40 rounded-full blur-[60px] mix-blend-multiply animate-pulse" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

                    {/* Main Content */}
                    <div className="lg:col-span-7 flex flex-col items-start text-left">

                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-100 mb-8"
                        >
                            <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                            <span className="text-xs font-bold tracking-widest text-slate-800 uppercase">Premium Audiology Care</span>
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium text-slate-900 leading-[0.9] tracking-tight mb-8"
                        >
                            The <span className="italic text-blue-900">Art</span> of <br />
                            Hearing <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">Clearly.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed mb-10"
                        >
                            Experience a world where sound is crystal clear. We combine 25 years of medical expertise with state-of-the-art diagnostic technology.
                        </motion.p>

                        {/* Actions */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Link href="/contact" className="group relative px-8 py-4 bg-slate-900 text-white rounded-full overflow-hidden shadow-2xl hover:shadow-blue-900/20 transition-all hover:-translate-y-1">
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <span className="relative flex items-center gap-3 font-medium">
                                    Book Your Consultation
                                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            </Link>

                            <Link href="/services" className="px-8 py-4 bg-white text-slate-900 rounded-full border border-slate-200 hover:border-slate-300 transition-colors font-medium flex items-center gap-3 hover:bg-slate-50">
                                <Play size={16} className="fill-slate-900" />
                                How We Work
                            </Link>
                        </motion.div>

                        {/* Trust Indicators */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 0.8 }}
                            className="mt-16 flex items-center gap-8 border-t border-slate-200/60 pt-8 w-full max-w-lg"
                        >
                            <div>
                                <h4 className="text-3xl font-serif text-slate-900">4k+</h4>
                                <p className="text-sm text-slate-500">Lives Changed</p>
                            </div>
                            <div className="h-10 w-px bg-slate-200" />
                            <div>
                                <h4 className="text-3xl font-serif text-slate-900">4.9</h4>
                                <div className="flex text-yellow-500 gap-0.5 mt-1">
                                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                                </div>
                            </div>
                            <div className="h-10 w-px bg-slate-200" />
                            <div className="flex items-center gap-3">
                                <div className="bg-green-100 p-2 rounded-full">
                                    <Activity size={20} className="text-green-600" />
                                </div>
                                <p className="text-sm text-slate-500 leading-tight">Certified <br /> Professionals</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Visual Side */}
                    <div className="lg:col-span-5 relative h-[400px] md:h-[500px] lg:h-[600px] w-full perspective-[2000px] mt-12 lg:mt-0">
                        {/* The Main Card */}
                        <motion.div
                            style={{
                                rotateX: useTransform(mouseY, [-0.5, 0.5], [5, -5]),
                                rotateY: useTransform(mouseX, [-0.5, 0.5], [-5, 5]),
                            }}
                            className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl border-[6px] border-white z-20 group"
                        >
                            <Image
                                src="/about_page_images/isha-clinic-6.jpg"
                                alt="Isha Hearing Clinic Interior"
                                fill
                                className="object-cover scale-105 group-hover:scale-110 transition-transform duration-[2s]"
                                priority
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />

                            {/* Glass Overlay Gradient at bottom */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />

                            {/* Floating Review Card */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute bottom-6 left-6 right-6 glass p-4 md:p-6 rounded-2xl flex items-center gap-4 hover:bg-white/90 transition-colors cursor-default"
                            >
                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-base md:text-lg">
                                    98%
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-slate-800">Review Satisfaction</p>
                                    <p className="text-[10px] md:text-xs text-slate-500">from 1200+ verified patients</p>
                                </div>
                                <button className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white">
                                    <ArrowRight size={14} />
                                </button>
                            </motion.div>
                        </motion.div>

                        {/* Decorative Elements around the image */}
                        <motion.div
                            style={{
                                x: useTransform(mouseX, [-0.5, 0.5], [-20, 20]),
                                y: useTransform(mouseY, [-0.5, 0.5], [10, -10])
                            }}
                            className="absolute -top-12 -right-12 w-64 h-64 bg-teal-100 rounded-full blur-3xl opacity-60 -z-10"
                        />
                        <motion.div
                            style={{
                                x: useTransform(mouseX, [-0.5, 0.5], [20, -20]),
                                y: useTransform(mouseY, [-0.5, 0.5], [-10, 10])
                            }}
                            className="absolute -bottom-12 -left-12 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-60 -z-10"
                        />

                        {/* Geometric Accent */}
                        <div className="absolute top-6 -left-2 md:top-10 md:-left-6 z-30">
                            <div className="glass-dark p-3 md:p-4 rounded-2xl shadow-xl flex flex-col items-center gap-2">
                                <span className="text-xl md:text-2xl">👂</span>
                                <span className="text-[8px] md:text-[10px] font-bold text-white uppercase tracking-widest">Test</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
