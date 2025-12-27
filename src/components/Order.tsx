"use client";

import { useState } from "react";
import { Copy, Check, Phone } from "lucide-react";

export default function Order() {
    const [copied, setCopied] = useState(false);
    const ACCOUNT_NUMBER = "5954613802";

    const copyToClipboard = () => {
        navigator.clipboard.writeText(ACCOUNT_NUMBER);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="py-24 px-6 md:px-0 bg-white">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        {/* Bank Info */}
                        <div className="p-8 md:p-12 bg-gray-50 flex flex-col justify-center">
                            <h3 className="text-2xl font-bold text-black mb-6">Төлбөр төлөх</h3>

                            <div className="space-y-6">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Банк</p>
                                    <div className="flex items-center gap-3 text-black font-semibold text-lg">
                                        <span>ХААН Банк</span>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Дансны дугаар</p>
                                    <div className="flex items-center gap-3">
                                        <code className="text-xl font-mono text-black">{ACCOUNT_NUMBER}</code>
                                        <button
                                            onClick={copyToClipboard}
                                            className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-gray-500 hover:text-black"
                                        >
                                            {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Дансны нэр</p>
                                    <p className="text-lg font-medium text-black">НЯМДОРЖ ЭНХИЙНБИЛЭГ</p>
                                </div>

                                <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                                    <p className="text-sm text-blue-700 leading-relaxed">
                                        <span className="font-bold">Анхааруулга:</span> Гүйлгээний утга дээр <strong>Утасны дугаар + IG NAME + Хайрцагны өнгө</strong> заавал бичээрэй.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="p-8 md:p-12 bg-white flex flex-col justify-center">
                            <h3 className="text-2xl font-bold text-black mb-6">Холбоо барих</h3>
                            <p className="text-gray-500 mb-8">
                                Танд асуулт байна уу? Бидэнтэй холбогдоорой.
                            </p>

                            <div className="space-y-4">
                                <a href="tel:85761776" className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-black transition-colors group">
                                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <span className="font-medium text-gray-700 group-hover:text-black">8576-1776</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
