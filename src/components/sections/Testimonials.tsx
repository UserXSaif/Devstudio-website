"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
    {
        quote: "The attention to detail is unmatched. Our conversion rates doubled after the redesign.",
        author: "Sarah Jenkins",
        role: "CEO, TechFlow",
    },
    {
        quote: "Fast, professional, and distinct. Exactly the Silicon Valley aesthetic we were looking for.",
        author: "Michael Chen",
        role: "Founder, StartScale",
    },
    {
        quote: "Incredible engineering standards. The code is as beautiful as the interface.",
        author: "Alex Rivera",
        role: "CTO, DataPulse",
    },
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="py-24 bg-[#030014]">
            <div className="container-width">
                <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-16">
                    Client Stories
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Card className="h-full bg-white/5 border-white/10 hover:border-primary/30 transition-colors">
                                <CardContent className="pt-8 relative">
                                    <Quote className="absolute top-6 left-6 w-8 h-8 text-primary/20" />
                                    <p className="text-gray-300 text-lg mb-6 italic relative z-10 pt-4">
                                        "{t.quote}"
                                    </p>
                                    <div>
                                        <h4 className="font-bold text-white">{t.author}</h4>
                                        <p className="text-sm text-gray-500">{t.role}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
