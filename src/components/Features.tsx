"use client";

import { motion } from "framer-motion";
import { Music, Lightbulb, Image as ImageIcon } from "lucide-react";

const features = [
    {
        icon: <Music className="w-8 h-8 text-rose-500" />,
        title: "Уянгалаг Аялгуу",
        description: "Ард талын оньсыг эргүүлэхэд таны сэтгэлд хоногшсон нандин аялгуу эгшиглэх болно.",
    },
    {
        icon: <Lightbulb className="w-8 h-8 text-amber-500" />,
        title: "Зөөлөн Гэрэл",
        description: "Харанхуйд ч таны зургийг гэрэлтүүлж, халуун дулаан уур амьсгал бүрдүүлнэ.",
    },
    {
        icon: <ImageIcon className="w-8 h-8 text-blue-500" />,
        title: "Таны Зураг",
        description: "Өөрийн хүссэн зургаа хийх боломжтой. Дурсамжаа мөнхлөх хамгийн сайхан арга.",
    },
];

export default function Features() {
    return (
        <section className="py-16 px-6 relative">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-black">
                        Яагаад сонгох вэ?
                    </h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Зүгээр нэг хайрцаг биш. Сэтгэл хөдөлгөм мэдрэмж.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="group p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all"
                        >
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 bg-gray-50`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-black mb-3">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed text-sm">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
