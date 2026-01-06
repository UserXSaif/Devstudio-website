"use client";

import React from "react";
import { motion } from "framer-motion";

const steps = [
    {
        number: "01",
        title: "Discovery & Strategy",
        description: "We start by diving deep into your goals. I analyze your audience, competitors, and requirements to build a roadmap for success.",
    },
    {
        number: "02",
        title: "Design & Prototyping",
        description: "I craft pixel-perfect designs with wireframes and high-fidelity mockups. You'll see exactly how your product will look and feel.",
    },
    {
        number: "03",
        title: "Development",
        description: "Using the latest tech stack (Next.js, TypeScript), I build your site with clean, maintainable code, ensuring speed and scalability.",
    },
    {
        number: "04",
        title: "Launch & Support",
        description: "After rigorous testing, we go live. I provide post-launch support to ensure everything runs smoothly as you grow.",
    },
];

const Process = () => {
    return (
        <section id="process" className="relative py-24 bg-[#030014] overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-[20%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />

            <div className="container-width relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Simple, Transparent Process</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        From concept to code, I keep you involved at every step. No jargon, just clear communication and results.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative group "
                        >
                            <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 opacity-0 group-hover:opacity-25 transition duration-500 blur-lg" />
                            <div className="relative p-6 h-full bg-[#0a0a0a] border border-white/5 rounded-xl hover:border-white/20 transition-colors">
                                <span className="text-6xl font-bold text-white/5 absolute -top-4 -right-2 select-none group-hover:text-primary/10 transition-colors duration-500">
                                    {step.number}
                                </span>

                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary font-bold border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    {index + 1}
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                                    {step.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
