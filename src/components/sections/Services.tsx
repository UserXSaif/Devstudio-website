"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Layout, Smartphone, Rocket, Search, ShieldCheck } from "lucide-react";

const services = [
    {
        title: "Full-Stack Development",
        description: "Robust, scalable web applications built with Next.js, React, and Node.js. Optimized for performance and growth.",
        icon: Code,
        gradient: "from-blue-500 to-cyan-500",
    },
    {
        title: "UI/UX Design",
        description: "Premium, Silicon Valley aesthetics. I design interfaces that are not just beautiful but intuitive and conversion-focused.",
        icon: Layout,
        gradient: "from-purple-500 to-pink-500",
    },
    {
        title: "Mobile Responsiveness",
        description: "Flawless experiences across all devices. Your site will look stunning on 4K monitors and mobile screens alike.",
        icon: Smartphone,
        gradient: "from-orange-500 to-red-500",
    },
    {
        title: "Performance Optimization",
        description: "Lightning-fast load times. I optimize every line of code to ensure your users never have to wait.",
        icon: Rocket,
        gradient: "from-green-500 to-emerald-500",
    },
    {
        title: "SEO Strategy",
        description: "Built-in technical SEO to help you rank higher. Semantically correct HTML and meta tag optimization.",
        icon: Search,
        gradient: "from-yellow-400 to-orange-400",
    },
    {
        title: "Secure & Reliable",
        description: "Enterprise-grade security practices. Data protection and reliable architecture you can trust.",
        icon: ShieldCheck,
        gradient: "from-indigo-500 to-purple-500",
    },
];

const Services = () => {
    return (
        <section id="services" className="relative py-24 bg-[#030014]">
            <div className="container-width relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-2xl mx-auto mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-4">
                        What I Bring to the Table
                    </h2>
                    <p className="text-gray-400 text-lg">
                        Comprehensive digital solutions tailored for ambitious brands.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300 group hover:-translate-y-1 hover:border-white/10 overflow-hidden relative">
                                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${service.gradient} opacity-50 group-hover:opacity-100 transition-opacity`} />
                                <CardHeader>
                                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                        <service.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <CardTitle className="mb-2 group-hover:text-primary transition-colors">{service.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-base">
                                        {service.description}
                                    </CardDescription>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
