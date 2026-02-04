"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Heart, Shield, Users, Trophy, Lightbulb, ArrowRight, Star } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="bg-white">
            {/* Header */}
            <section className="relative bg-slate-950 text-white py-32 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] pointer-events-none mix-blend-overlay" />
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-4 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
                            Since 2022
                        </span>
                        <h1 className="text-5xl md:text-7xl font-serif font-medium mb-8 leading-tight">
                            Restoring the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-teal-200 to-white">Symphony of Life.</span>
                        </h1>
                        <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">
                            Your trusted partner in advanced hearing care. We combine 25 years of combined expertise with compassionate care to help you rediscover the joy of sound.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main Content: About Us */}
            <section className="py-24 relative overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        {/* Intro Text */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-serif font-medium text-slate-900 mb-8 leading-tight">
                                Welcome to <br />
                                <span className="text-blue-900">Isha Hearing Clinic.</span>
                            </h2>
                            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                                <p>
                                    We are dedicated to helping you reconnect with the sounds of life. As trusted hearing aid professionals in Bengaluru, we specialize in providing personalized hearing solutions tailored to your unique needs.
                                </p>
                                <p>
                                    With years of experience and a passion for improving lives, our team offers expert guidance in selecting, fitting, and maintaining the best hearing aids for you. From comprehensive hearing evaluations to state-of-the-art hearing aid technology, we are here to ensure you receive the highest level of care.
                                </p>
                                <p className="font-medium text-slate-800">
                                    By delivering innovative solutions, exceptional care, and fostering long-term relationships with our clients, we became a most trusted hearing clinic in Bengaluru.
                                </p>
                            </div>

                            <div className="mt-10 pt-10 border-t border-slate-100 flex items-center gap-8">
                                <div>
                                    <h4 className="text-3xl font-bold text-slate-900">4+</h4>
                                    <p className="text-sm text-slate-500">Years of Experience</p>
                                </div>
                                <div className="w-px h-12 bg-slate-200" />
                                <div>
                                    <h4 className="text-3xl font-bold text-slate-900">1000+</h4>
                                    <p className="text-sm text-slate-500">Happy Patients</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Image Composition */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-4 pt-12">
                                    <div className="relative h-64 w-full rounded-2xl overflow-hidden shadow-xl">
                                        <Image src="/about_page_images/WhatsApp-Image-2025-01-13-at-3.29.40-PM-1_cleanup-e1741775733380.png" alt="Clinical Excellence" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                                    </div>
                                    <div className="relative h-48 w-full rounded-2xl overflow-hidden shadow-xl">
                                        <Image src="/about_page_images/isha-clinic-6.jpg" alt="Patient Care" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="relative h-48 w-full rounded-2xl overflow-hidden shadow-xl">
                                        <Image src="/about_page_images/isha-clinic-2-768x576.jpg" alt="Diagnostics" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                                    </div>
                                    <div className="relative h-72 w-full rounded-2xl overflow-hidden shadow-xl">
                                        <Image src="/about_page_images/WhatsApp-Image-2025-01-13-at-3.29.41-PM.jpeg" alt="Consultation" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50/50 rounded-full blur-3xl" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] pointer-events-none mix-blend-overlay" />
                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-blue-400 font-bold tracking-widest uppercase text-xs mb-4 block">Why Choose Us?</span>
                        <h2 className="text-3xl md:text-5xl font-serif font-medium mb-6">
                            Creating a Better, <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-teal-300">Sound-Filled Future For You.</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                num: "01",
                                title: "Certified Professionals",
                                desc: "Experienced experts committed to your hearing health with advanced certifications."
                            },
                            {
                                num: "02",
                                title: "Customized Solutions",
                                desc: "Hearing aids tailored specifically to your unique lifestyle, budget, and needs."
                            },
                            {
                                num: "03",
                                title: "Cutting-Edge Technology",
                                desc: "Access to the latest advancements from global leaders like Phonak, Signia, and Widex."
                            },
                            {
                                num: "04",
                                title: "Ongoing Support",
                                desc: "Continuous aftercare to ensure your hearing aids work perfectly for years to come."
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="group p-8 rounded-3xl bg-slate-800/50 border border-slate-700 hover:bg-slate-800 hover:border-blue-500/50 transition-all duration-300"
                            >
                                <span className="text-5xl font-bold text-slate-700 mb-6 block group-hover:text-blue-500/20 transition-colors">{item.num}</span>
                                <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                                <p className="text-slate-400 leading-relaxed text-sm">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-20 text-center">
                        <Link href="/contact" className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-blue-900/20 hover:scale-105 transition-transform">
                            Book an Appointment
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Interactive Gallery */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="mb-12 text-center md:text-left">
                        <h2 className="text-3xl font-serif font-medium text-slate-900">Inside Isha Hearing Clinic</h2>
                        <p className="text-slate-500 mt-2">Experience our state-of-the-art facilities designed for your comfort.</p>
                    </div>

                    <div className="hidden md:flex h-[500px] gap-2">
                        {[
                            { src: "/about_page_images/WhatsApp-Image-2025-01-13-at-3.29.40-PM-768x576.jpeg", title: "Waiting Area" },
                            { src: "/about_page_images/isha-clinic-3-768x576.jpg", title: "Consultation Room" },
                            { src: "/about_page_images/isha-clinic-7-e1741936650370-768x483.jpg", title: "Diagnostic Lab" },
                            { src: "/about_page_images/isha-clinic-5-768x345.jpg", title: "Testing Booth" },
                            { src: "/about_page_images/isha-clinic-4-768x345.jpg", title: "Hearing Aid Center" }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                className="relative flex-1 rounded-3xl overflow-hidden cursor-pointer group hover:flex-[3] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] border border-white/20 shadow-2xl"
                            >
                                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                <Image
                                    src={item.src}
                                    alt={item.title}
                                    fill
                                    className="object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 20vw"
                                />

                                {/* Glass Shine Effect */}
                                <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent opacity-50 z-20 pointer-events-none" />

                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 z-30">
                                    <h3 className="text-white text-xl font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex items-center gap-2">
                                        {item.title}
                                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-blue-400">→</span>
                                    </h3>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Mobile Gallery (Carousel style fallback) */}
                    <div className="md:hidden space-y-4">
                        {[
                            "/about_page_images/WhatsApp-Image-2025-01-13-at-3.29.40-PM-768x576.jpeg",
                            "/about_page_images/isha-clinic-3-768x576.jpg",
                            "/about_page_images/isha-clinic-7-e1741936650370-768x483.jpg"
                        ].map((src, i) => (
                            <div key={i} className="relative h-64 rounded-2xl overflow-hidden shadow-lg">
                                <Image src={src} alt="Clinic Interior" fill className="object-cover" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}
