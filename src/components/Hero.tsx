"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-20">
            {/* Background Spotlight */}
            <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl pointer-events-none" />

            <div className="z-10 text-center max-w-4xl mx-auto space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative"
                >
                    <h1 className="text-5xl md:text-8xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-2">
                        Дурсамжийн Хайрцаг
                    </h1>
                    <p className="text-lg md:text-2xl text-gray-400 font-light tracking-wide">
                        Хайртай хүмүүстээ өгөх хамгийн нандин бэлэг
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                    className="relative w-full max-w-[600px] aspect-square mx-auto mt-12 perspective-1000"
                >
                    {/* Glow effect behind product */}
                    <div className="absolute inset-0 bg-amber-500/20 blur-[100px] rounded-full" />

                    <div className="relative w-full h-full rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl shadow-amber-900/20">
                        <Image
                            src="/product.png"
                            alt="Memory Box"
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-700"
                            priority
                        />
                        {/* Reflection gloss */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-50 pointer-events-none" />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12"
                >
                    <a href="#order" className="group relative inline-flex items-center justify-center px-10 py-4 text-lg font-semibold text-black bg-white rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
                        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="relative">Захиалах</span>
                    </a>
                    <p className="text-sm text-gray-500">Үнэ: 85,000₮</p>
                </motion.div>
            </div>
        </section>
    );
}
