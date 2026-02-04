"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Header */}
            <section className="relative bg-slate-950 text-white py-32 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] pointer-events-none mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 bis-transparent to-slate-950/90 z-0" />

                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-serif font-medium mb-6"
                    >
                        Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">Touch.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-slate-400 text-xl max-w-xl mx-auto"
                    >
                        We are here to listen. Visit us, call us, or write to us for improved hearing health.
                    </motion.p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="py-24 relative">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Contact Info */}
                        <div>
                            <h2 className="text-3xl font-serif font-medium text-slate-900 mb-8">Contact Information</h2>
                            <div className="space-y-8">
                                <div className="flex items-start gap-6 group">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform shadow-sm">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 mb-1">Phone Number</h3>
                                        <p className="text-slate-500 mb-2">Mon-Sat from 10am to 7pm</p>
                                        <a href="tel:+918660497089" className="text-xl font-medium text-blue-600 hover:text-blue-700 transition-colors">+91 866049 7089</a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-6 group">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-teal-600 group-hover:scale-110 transition-transform shadow-sm">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 mb-1">Email Address</h3>
                                        <p className="text-slate-500 mb-2">For general inquiries</p>
                                        <a href="mailto:ishahearingclinic@gmail.com" className="text-xl font-medium text-slate-900 hover:text-teal-600 transition-colors">ishahearingclinic@gmail.com</a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-6 group">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-yellow-600 group-hover:scale-110 transition-transform shadow-sm">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 mb-1">Clinic Locations</h3>
                                        <div className="space-y-4 mt-4">
                                            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                                                <h4 className="font-bold text-slate-900 mb-1">Rajajinagar Branch</h4>
                                                <p className="text-slate-600 text-sm leading-relaxed">
                                                    No. 883, 1st Floor, Modi Hospital Rd, Manjunath Nagar, Basaveshwar Nagar, Bengaluru, Karnataka 560010
                                                </p>
                                            </div>
                                            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                                                <h4 className="font-bold text-slate-900 mb-1">Vijayanagar Branch</h4>
                                                <p className="text-slate-600 text-sm leading-relaxed">
                                                    No. 123, Some Main Road, Vijayanagar, Bengaluru (Add full address if known)
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Layout for Map / Form */}
                        <div className="bg-slate-50 rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-xl">
                            <h3 className="text-2xl font-serif font-medium text-slate-900 mb-6">Send us a Message</h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">First Name</label>
                                        <input type="text" placeholder="John" className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Last Name</label>
                                        <input type="text" placeholder="Doe" className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Phone Number</label>
                                    <input type="tel" placeholder="+91 99999 99999" className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Message</label>
                                    <textarea rows={4} placeholder="How can we help you?" className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none" />
                                </div>
                                <button type="submit" className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/10 hover:shadow-blue-900/20">
                                    Send Message
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}
