"use client";

import { Check, X } from "lucide-react";

export default function Comparison() {
    return (
        <section className="py-16 px-6 bg-gray-50">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-black mb-4">Ялгаа нь маш тодорхой</h2>
                    <p className="text-gray-500">Яагаад бусад нь биш, бид гэж?</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Us */}
                    <div className="bg-white p-8 rounded-3xl shadow-xl border-2 border-green-500 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-green-500" />
                        <h3 className="text-2xl font-bold text-black mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-sm">✓</span>
                            Memory Box
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-gray-700">
                                <Check className="w-5 h-5 text-green-500 shrink-0" />
                                <span className="font-medium">Өндөр чанартай модон хайрцаг</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-700">
                                <Check className="w-5 h-5 text-green-500 shrink-0" />
                                <span className="font-medium">Тод, гэрэлтдэг LED систем</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-700">
                                <Check className="w-5 h-5 text-green-500 shrink-0" />
                                <span className="font-medium">4 талт эргэдэг зураг</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-700">
                                <Check className="w-5 h-5 text-green-500 shrink-0" />
                                <span className="font-medium">USB цэнэглэгчтэй</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-700">
                                <Check className="w-5 h-5 text-green-500 shrink-0" />
                                <span className="font-medium">Бэлэглэхэд бэлэн савлагаа</span>
                            </li>
                        </ul>
                    </div>

                    {/* Others */}
                    <div className="bg-white p-8 rounded-3xl border border-gray-200 opacity-70 grayscale hover:grayscale-0 transition-all">
                        <h3 className="text-2xl font-bold text-gray-400 mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 text-sm">✕</span>
                            Бусад
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-gray-400">
                                <X className="w-5 h-5 text-gray-300 shrink-0" />
                                <span>Хямдхан хуванцар материал</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <X className="w-5 h-5 text-gray-300 shrink-0" />
                                <span>Бүдэг гэрэл эсвэл гэрэлгүй</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <X className="w-5 h-5 text-gray-300 shrink-0" />
                                <span>Зураг солих боломжгүй</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <X className="w-5 h-5 text-gray-300 shrink-0" />
                                <span>Батерей дууссан үед ажиллахгүй</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <X className="w-5 h-5 text-gray-300 shrink-0" />
                                <span>Энгийн гялгар уутан савлагаа</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
