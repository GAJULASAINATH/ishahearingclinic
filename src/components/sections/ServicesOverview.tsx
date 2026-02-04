"use client";

import { motion } from "framer-motion";
import { Activity, Ear, Headphones, Settings, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const services = [
    {
        icon: <Activity className="w-6 h-6 text-white" />,
        color: "bg-blue-600",
        title: "Diagnostic Assessment",
        description: "Clinical-grade hearing tests including PTA, Tympanometry, and OAE to map your hearing profile with precision.",
        image: "/raw_images/OAE-test-r06kl007138a6rzejtf91pe3h1wc3r3v6hhvw6w4a4.png"
    },
    {
        icon: <Headphones className="w-6 h-6 text-white" />,
        color: "bg-teal-500",
        title: "Hearing Aid Fitting",
        description: "Bespoke fitting of elite digital hearing aids from global leaders like Phonak, Signia, and Widex.",
        image: "/raw_images/bluetooth-hearing-aid.webp"
    },
    {
        icon: <Settings className="w-6 h-6 text-white" />,
        color: "bg-indigo-600",
        title: "Repair & Maintenance",
        description: "White-glove maintenance and repair services to ensure your device performs at its peak longevity.",
        image: "/raw_images/hearing-aid-maintenance.webp"
    },
    {
        icon: <Ear className="w-6 h-6 text-white" />,
        color: "bg-rose-500",
        title: "Tinnitus Solutions",
        description: "Advanced acoustic therapies and counseling strategies designed to alleviate the burden of tinnitus.",
        image: "/raw_images/in-the-canal-hearing-aids-500x500-isha.webp"
    }
];

export default function ServicesOverview() {
    return (
        <section className="py-32 bg-slate-50 relative overflow-hidden">
            {/* Subtle Grid Background */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-2xl">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-blue-600 font-bold tracking-widest uppercase text-xs mb-4 block"
                        >
                            Our Expertise
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-5xl font-serif font-medium text-slate-900 leading-tight"
                        >
                            Holistic Hearing <br className="hidden md:block" />
                            <span className="italic text-slate-500">Care Solutions</span>
                        </motion.h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="group relative rounded-3xl bg-white border border-slate-100 hover:border-transparent hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500 overflow-hidden flex flex-col h-full"
                            style={{ willChange: "transform" }}
                        >
                            {/* Image Header Area */}
                            <div className="relative h-48 w-full bg-slate-50 p-6 flex items-center justify-center overflow-hidden">
                                {/* Background blob for nicer integration */}
                                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 ${service.color.replace('bg-', 'bg-opacity-10 bg-')} rounded-full blur-2xl`} />

                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    width={200}
                                    height={200}
                                    className="relative z-10 object-contain w-auto h-full group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            <div className="p-8 flex flex-col flex-1 relative">
                                <div className={`absolute top-0 right-8 -translate-y-1/2 w-12 h-12 rounded-2xl ${service.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 ring-4 ring-white`}>
                                    {service.icon}
                                </div>

                                <h3 className="text-xl font-bold text-slate-900 mb-4 font-serif mt-2">
                                    {service.title}
                                </h3>
                                <p className="text-slate-500 leading-relaxed text-sm mb-6 flex-1">
                                    {service.description}
                                </p>

                                <Link href="/services" className="inline-flex items-center text-blue-600 font-semibold text-sm hover:gap-2 transition-all">
                                    Learn More <ArrowRight size={14} className="ml-2" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
