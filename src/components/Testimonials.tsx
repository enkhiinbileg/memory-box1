"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import { X } from "lucide-react";

const reviews = [
    "/testimonials/uploaded-review-1.png",
    "/testimonials/uploaded-review-2.png",
    "/testimonials/uploaded-review-3.png",
    "/testimonials/review-new-1.png",
    "/testimonials/review-1.jpg",
    "/testimonials/review-2.jpg",
    "/testimonials/review-3.jpg",
    "/testimonials/review-4.jpg",
    "/testimonials/review-5.jpg",
    "/testimonials/review-1.jpg", // Duplicate for loop effect
    "/testimonials/review-2.jpg",
    "/testimonials/review-3.jpg",
];

// Split reviews into columns for the effect
const col1 = [reviews[0], reviews[1], reviews[2], reviews[0]];
const col2 = [reviews[3], reviews[4], reviews[0], reviews[1]];
const col3 = [reviews[2], reviews[3], reviews[4], reviews[2]];

export default function Testimonials() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    // Parallax transforms
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -150]);

    return (
        <section ref={containerRef} className="py-24 relative overflow-hidden bg-white">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-5xl font-bold mb-4 text-black tracking-tight"
                    >
                        Хэрэглэгчдийн сэтгэгдэл
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-500 text-lg font-light"
                    >
                        Биднийг сонгосон танд баярлалаа.
                    </motion.p>
                </div>

                {/* Parallax Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[800px] overflow-hidden mask-gradient-y">
                    <Column images={col1} y={y1} setSelected={setSelectedImage} />
                    <Column images={col2} y={y2} setSelected={setSelectedImage} className="hidden md:flex" />
                    <Column images={col3} y={y3} setSelected={setSelectedImage} className="hidden lg:flex" />
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
                    onClick={() => setSelectedImage(null)}
                >
                    <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
                        <X className="w-10 h-10" />
                    </button>
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="relative max-w-4xl max-h-[90vh] w-full h-full rounded-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={selectedImage}
                            alt="Review"
                            fill
                            className="object-contain"
                        />
                    </motion.div>
                </motion.div>
            )}

            <style jsx global>{`
        .mask-gradient-y {
            mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
        </section>
    );
}

function Column({ images, y, setSelected, className = "" }: { images: string[], y: any, setSelected: (s: string) => void, className?: string }) {
    return (
        <motion.div style={{ y }} className={`flex flex-col gap-6 md:gap-8 ${className}`}>
            {images.map((src, i) => (
                <div
                    key={i}
                    className="relative group rounded-3xl overflow-hidden border border-gray-100 shadow-lg bg-gray-50 cursor-zoom-in"
                    onClick={() => setSelected(src)}
                >
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors z-10" />
                    <Image
                        src={src}
                        alt="Review"
                        width={500}
                        height={800}
                        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700 ease-out"
                    />
                </div>
            ))}
        </motion.div>
    );
}
