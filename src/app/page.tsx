"use client";

import ProductHero from "@/components/ProductHero";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Order from "@/components/Order";
import Comparison from "@/components/Comparison";
import AnnouncementBar from "@/components/AnnouncementBar";
import HowItWorks from "@/components/HowItWorks";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black overflow-x-hidden selection:bg-gray-100 selection:text-black">
      <AnnouncementBar />
      <nav className="sticky top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <span className="font-bold text-xl tracking-tight">Memory Box.</span>
        <a href="#order" className="px-4 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors">Захиалах</a>
      </nav>

      <div className="pt-6">
        <ProductHero />
      </div>

      <HowItWorks />

      <div className="py-12 bg-gray-50/50">
        <Comparison />
      </div>

      <div className="bg-gray-50 py-12">
        <Features />
      </div>

      <Testimonials />

      {/* Keeping legacy order section at bottom as fallback or remover it ifredundant? */}
      {/* Let's keep it but hide it if we want the main action to be top. 
          Actually the user wants the reference design which usually just has the product page.
          But having the bank info at the bottom is still useful for manual payment.
      */}
      <div id="order" className="bg-white">
        <Order />
      </div>
      <footer className="bg-black text-white pt-16 pb-8 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h4 className="font-bold text-xl mb-4">Memory Box.</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Бид таны нандин дурсамжийг мөнхөлж, хайртай хүмүүст тань баяр баясал бэлэглэх зорилготой.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Холбоос</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Нүүр хуудас</a></li>
              <li><a href="#order" className="hover:text-white transition-colors">Захиалах</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Бидний тухай</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Тусламж</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Түгээмэл асуулт</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Хүргэлтийн нөхцөл</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Буцаах журам</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Холбоо барих</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Утас: 8576-1776</li>
              <li>И-мэйл: info@memorybox.mn</li>
              <li>Хаяг: Улаанбаатар хот</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-900 text-center text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Memory Box. Бүх эрх хуулиар хамгаалагдсан.</p>
        </div>
      </footer>
    </main>
  );
}
