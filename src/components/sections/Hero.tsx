"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Terminal } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 w-full h-full bg-[#030014]">
                {/* Grid Pattern could go here if using mini-svg-data-uri, implementing via CSS in global for now or just gradients */}
                <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[120px] animate-pulse-slow" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-600/20 blur-[120px] animate-pulse-slow delay-1000" />
            </div>

            <div className="container-width relative z-10 flex flex-col md:flex-row items-center gap-12 lg:gap-20">

                {/* Left Content */}
                <div className="flex-1 text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6"
                    >
                        <Sparkles className="w-4 h-4" />
                        <span>Accepting New Projects for 2026</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
                    >
                        Crafting Digital <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                            Masterpieces
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg text-gray-400 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed"
                    >
                        I build premium, high-converting websites for ambitious startups.
                        Silicon Valley standard design meet robust engineering.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
                    >
                        <Button size="lg" variant="glow" className="group">
                            View All Work
                            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                        </Button>
                        <Link href="#contact">
                            <Button size="lg" variant="outline">
                                Contact Me
                            </Button>
                        </Link>
                    </motion.div>
                </div>

                {/* Right Visual (Code/Preview Mockup) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex-1 w-full max-w-[600px]"
                >
                    <div className="relative rounded-2xl border border-white/10 bg-[#0a0a0a]/80 backdrop-blur-xl shadow-2xl overflow-hidden aspect-[4/3] group">
                        {/* Window Controls */}
                        <div className="flex items-center gap-2 p-4 border-b border-white/5 bg-white/5">
                            <div className="w-3 h-3 rounded-full bg-red-500/80" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                            <div className="w-3 h-3 rounded-full bg-green-500/80" />
                            <div className="flex-1 text-center text-xs text-gray-500 font-mono">
                                developer.tsx
                            </div>
                        </div>

                        {/* Code Content Simulation - Could be real code or visual */}
                        <div className="p-6 font-mono text-sm space-y-4">
                            <div className="flex gap-4">
                                <div className="text-gray-600 select-none flex flex-col text-right">
                                    <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                                </div>
                                <div className="text-blue-300">
                                    <p><span className="text-purple-400">const</span> <span className="text-yellow-300">SpaceX</span> = () ={">"} {"{"}</p>
                                    <p className="pl-4"><span className="text-purple-400">return</span> (</p>
                                    <p className="pl-8 text-green-300">"Launch Innovation"</p>
                                    <p className="pl-4">);</p>
                                    <p>{"}"}</p>
                                </div>
                            </div>

                            <div className="mt-8 p-4 rounded bg-primary/10 border border-primary/20">
                                <p className="text-primary text-xs uppercase tracking-wider font-bold mb-2">Build Success</p>
                                <div className="w-full bg-primary/20 h-1 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                                        className="h-full bg-primary"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Floating Element 1 - React Logo */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-20 right-10 w-16 h-16 bg-[#222] rounded-xl border border-white/10 flex items-center justify-center shadow-lg"
                        >
                            <div className="text-cyan-400 text-2xl font-bold">⚛</div>
                        </motion.div>

                        {/* Floating Element 2 - Tailwind */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                            className="absolute bottom-20 left-10 p-3 bg-[#222] rounded-xl border border-white/10 flex items-center gap-2 shadow-lg"
                        >
                            <div className="w-3 h-3 rounded-full bg-cyan-400" />
                            <span className="text-xs text-gray-300 font-bold">Tailwind</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
