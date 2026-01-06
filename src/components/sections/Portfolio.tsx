"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

// Placeholder data
const projects = [
    {
        title: "FinTech Dashboard",
        category: "Web Application",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
        gradient: "from-blue-600 to-indigo-600",
    },
    {
        title: "E-Commerce Platform",
        category: "Next.js Storefront",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
        gradient: "from-purple-600 to-pink-600",
    },
    {
        title: "AI SaaS Landing Page",
        category: "Marketing Site",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2565&auto=format&fit=crop",
        gradient: "from-cyan-600 to-teal-600",
    },
];

const Portfolio = () => {
    return (
        <section id="portfolio" className="py-24 bg-[#030014]">
            <div className="container-width">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
                >
                    <div className="max-w-xl">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Selected Work</h2>
                        <p className="text-gray-400 text-lg">
                            A showcase of performance, design, and functionality.
                        </p>
                    </div>
                    <Button variant="outline">View Github</Button>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative rounded-xl overflow-hidden border border-white/10 bg-white/5"
                        >
                            {/* Image Container */}
                            <div className="aspect-[4/3] overflow-hidden relative">
                                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 mix-blend-overlay z-10`} />
                                {/* Using Unsplash for placeholders, ensuring to use <Image/> but with unoptimized or remote config if needed. 
                     For simplicity in this environment, I'll use standard img tag or configured Next Image.
                     To allow external images, I need to configure next.config.ts, but standard img is safer for immediate preview without config.
                  */}
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center gap-4 backdrop-blur-sm">
                                    <Button size="icon" variant="ghost" className="rounded-full bg-white/10 hover:bg-white/20 text-white">
                                        <ExternalLink className="w-5 h-5" />
                                    </Button>
                                    <Button size="icon" variant="ghost" className="rounded-full bg-white/10 hover:bg-white/20 text-white">
                                        <Github className="w-5 h-5" />
                                    </Button>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <p className="text-primary text-sm font-medium mb-2">{project.category}</p>
                                <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
