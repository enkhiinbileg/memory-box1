"use client";

import { Upload, Settings, Gift, ShoppingBag, Instagram, Truck } from "lucide-react";
import Image from "next/image";

export default function HowItWorks() {
    const steps = [
        {
            id: 1,
            title: "1. Захиалга өгөх",
            description: "Өөрийн хүссэн өнгө болон зургийн тоогоо сонгоод захиалгаа өгнө үү.",
            icon: <ShoppingBag className="w-8 h-8 text-black" />
        },
        {
            id: 2,
            title: "2. Баталгаажуулах",
            description: "Төлбөрийн баримтаа Instagram чатаар илгээж баталгаажуулаарай.",
            icon: <Instagram className="w-8 h-8 text-black" />
        },
        {
            id: 3,
            title: "3. Хүргэлтээр ав",
            description: "Таны захиалга бэлэн болмогц таны гарт хүргэгдэх болно. Бэлэглэхэд бэлэн.",
            icon: <Gift className="w-8 h-8 text-black" />
        }
    ];

    return (
        <section className="py-20 bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Хэрхэн захиалах вэ?</h2>
                    <p className="text-gray-500">Маш хялбар 3 алхам</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {steps.map((step) => (
                        <div key={step.id} className="text-center group">
                            <div className="relative w-24 h-24 mx-auto mb-6 bg-gray-50 rounded-full flex items-center justify-center border-2 border-gray-100 group-hover:border-black group-hover:scale-110 transition-all duration-300">
                                {step.icon}
                                <div className="absolute -top-1 -right-1 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm border-2 border-white">
                                    {step.id}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-black mb-3">{step.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed px-4">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
