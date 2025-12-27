"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Star, ChevronDown, Check, Package, ShieldCheck, Camera } from "lucide-react";

export default function ProductHero() {
    const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
    const [selectedImage, setSelectedImage] = useState(0);
    const [photoCount, setPhotoCount] = useState<8 | 16>(8);
    const [color, setColor] = useState<'brown' | 'amber'>('brown');
    // Dynamic images based on color selection
    const images = color === 'brown'
        ? ["/product-v3-3.jpg", "/product-v3-2.jpg", "/product-v3-1.jpg", "/product-brown.jpg"]
        : ["/product-v3-3.jpg", "/product-v3-2.jpg", "/product-v3-1.jpg", "/product-brown.jpg"];

    const price = photoCount === 8 ? 56000 : 66000;
    const oldPrice = photoCount === 8 ? 87000 : 107000;

    const toggleAccordion = (id: string) => {
        setActiveAccordion(activeAccordion === id ? null : id);
    };

    return (
        <section className="pt-24 pb-16 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left: Gallery */}
                <div className="space-y-4">
                    <div className="relative aspect-square w-full bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                        <Image
                            src={images[selectedImage]}
                            alt="Memory Box"
                            fill
                            className="object-contain p-4"
                            priority
                        />
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {images.map((src, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSelectedImage(idx)}
                                className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-black' : 'border-transparent hover:border-gray-200'}`}
                            >
                                <Image src={src} alt="thumbnail" fill className="object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right: Product Info */}
                <div className="space-y-8">
                    <div className="space-y-2">
                        <div className="flex items-center gap-1 text-sm text-yellow-500">
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                            <span className="text-gray-500 ml-2 font-medium">100+ Сэтгэгдэл</span>
                        </div>
                        <div className="bg-red-50 border border-red-100 p-3 rounded-lg mb-4 text-center animate-pulse">
                            <p className="text-red-600 font-bold text-sm">🎁 ӨНӨӨДӨР: 2 БЭЛЭГ ҮНЭГҮЙ ДАГАЛДАНА!</p>
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold text-black tracking-tight mb-2">Дурсамжийн Хайрцаг (Гэрэлтэй)</h1>

                        <div className="flex items-baseline gap-3 mb-6">
                            <span className="text-3xl font-bold text-black">{price.toLocaleString()}₮</span>
                            <span className="text-xl text-gray-400 line-through">{oldPrice.toLocaleString()}₮</span>
                            <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full uppercase tracking-wider">Хямдрал + Үнэгүй Хүргэлт</span>
                        </div>

                        <div className="space-y-2 mb-6 text-sm font-medium text-gray-700">
                            <div className="flex items-center gap-2">
                                <span className="text-lg">💝</span>
                                <span>Сэтгэлд хоногшсон зургуудаа мөнхөл</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-lg">📤</span>
                                <span>Маш хялбар, хурдан захиалга</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-lg">💰</span>
                                <span>90 хоногийн буцаан олгох баталгаа</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-white rounded-2xl border border-gray-200 shadow-sm space-y-6">
                        {/* Photo Count Selector */}
                        <div>
                            <label className="block text-sm font-bold text-gray-900 mb-3">Зургийн тоо сонгох:</label>
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => setPhotoCount(8)}
                                    className={`py-3 px-4 rounded-xl border-2 text-sm font-bold transition-all ${photoCount === 8 ? 'border-black bg-black text-white' : 'border-gray-200 text-gray-700 hover:border-gray-300'}`}
                                >
                                    8 Зураг (56k)
                                </button>
                                <button
                                    onClick={() => setPhotoCount(16)}
                                    className={`py-3 px-4 rounded-xl border-2 text-sm font-bold transition-all ${photoCount === 16 ? 'border-black bg-black text-white' : 'border-gray-200 text-gray-700 hover:border-gray-300'}`}
                                >
                                    16 Зураг (66k)
                                </button>
                            </div>
                        </div>

                        {/* Color Selector */}
                        <div>
                            <label className="block text-sm font-bold text-gray-900 mb-3">Өнгө сонгох: <span className="font-normal text-gray-500 capitalize">{color === 'brown' ? 'Бор (Brown)' : 'Улбар Шаргал (Amber)'}</span></label>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => { setColor('brown'); setSelectedImage(0); }}
                                    className={`w-12 h-12 rounded-full bg-[#3E2723] border-4 transition-all ${color === 'brown' ? 'border-black ring-2 ring-offset-2 ring-black scale-110' : 'border-transparent hover:scale-110'}`}
                                    title="Бор"
                                />
                                <button
                                    onClick={() => { setColor('amber'); setSelectedImage(0); }}
                                    className={`w-12 h-12 rounded-full bg-[#E6BF83] border-4 transition-all ${color === 'amber' ? 'border-black ring-2 ring-offset-2 ring-black scale-110' : 'border-gray-200 hover:scale-110'}`}
                                    title="Улбар Шаргал"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 space-y-3">
                        <div className="flex items-center gap-3 text-sm text-gray-700">
                            <Check className="w-5 h-5 text-green-500 shrink-0" />
                            <span>Өөрийн хүссэн зурагтай</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-700">
                            <Check className="w-5 h-5 text-green-500 shrink-0" />
                            <span>Гэрэл асдаг (USB-ээр цэнэглэдэг)</span>
                        </div>
                    </div>

                    {/* Customizer / Actions */}
                    <div className="space-y-4">
                        <a href="#order" className="block w-full py-4 bg-black text-white text-center font-bold text-lg rounded-full hover:bg-gray-900 hover:scale-[1.02] transition-all shadow-xl shadow-black/10">
                            ЗАХИАЛАХ
                        </a>
                    </div>

                    {/* Trust Badges */}
                    <div className="grid grid-cols-2 gap-2 py-6 border-y border-gray-100">
                        <div className="text-center flex flex-col items-center gap-2">
                            <Package className="w-6 h-6 text-gray-400" />
                            <span className="text-xs text-gray-600 font-medium">Үнэгүй Хүргэлт</span>
                        </div>
                        <div className="text-center flex flex-col items-center gap-2">
                            <ShieldCheck className="w-6 h-6 text-gray-400" />
                            <span className="text-xs text-gray-600 font-medium">90 хоногийн баталгаа</span>
                        </div>
                    </div>

                    {/* Accordions */}
                    <div className="divide-y divide-gray-100">
                        <AccordionItem
                            title="Багцад юу дагалдах вэ?"
                            isOpen={activeAccordion === 'included'}
                            onClick={() => toggleAccordion('included')}
                        >
                            <ul className="list-disc list-inside space-y-1 text-gray-600">
                                <li>Дурсамжийн модон хайрцаг</li>
                                <li>Таны зураг хийх 4 талт хүрээ</li>
                                <li>LED гэрэл (USB цэнэглэгчтэй)</li>
                                <li>Бэлгийн савлагаа</li>
                            </ul>
                        </AccordionItem>
                        <AccordionItem
                            title="Хэрэглэх заавар"
                            isOpen={activeAccordion === 'manual'}
                            onClick={() => toggleAccordion('manual')}
                        >
                            <p className="text-gray-600">Хажуу талын бариулыг эргүүлснээр таны зураг эргэлдэх болно. Гэрлийг асаахын тулд дээд талын товчлуур дээр дарна.</p>
                        </AccordionItem>
                        <AccordionItem
                            title="Хүргэлт & Төлбөр"
                            isOpen={activeAccordion === 'shipping'}
                            onClick={() => toggleAccordion('shipping')}
                        >
                            <p className="text-gray-600">Улаанбаатар хот дотор хүргэгдэнэ. Хөдөө орон нутаг руу унаанд тавьж өгнө.</p>
                        </AccordionItem>
                    </div>
                </div>
            </div>
        </section>
    );
}

function AccordionItem({ title, children, isOpen, onClick }: { title: string, children: React.ReactNode, isOpen: boolean, onClick: () => void }) {
    return (
        <div className="py-4">
            <button onClick={onClick} className="w-full flex items-center justify-between font-medium text-black hover:text-gray-600 transition-colors">
                {title}
                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <motion.div
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                className="overflow-hidden"
            >
                <div className="pt-4 text-sm leading-relaxed">
                    {children}
                </div>
            </motion.div>
        </div>
    )
}
