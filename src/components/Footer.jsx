import React from 'react';
import { Send } from 'lucide-react';

export default function Footer() {
  return (
    <section id="cta" className="pt-4 pb-12 sm:pb-16 relative overflow-hidden">
      {/* Subtle bottom lime ambient wave */}
      <div className="absolute -bottom-24 left-1/3 w-[500px] h-64 bg-[#a3e635]/15 blur-[110px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-6 sm:py-8 text-center md:text-left">
          <div className="space-y-2.5 max-w-xl">
            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight">
              O&apos;z imkoniyatlaringizni <br className="hidden sm:block" />
              kengaytiring!
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Kompyuter savodxonligi kursiga yoziling <br className="hidden sm:block" />
              va zamonaviy ko&apos;nikmalarni egallang!
            </p>
          </div>

          <a
            href="https://t.me/temuurbek_21"
            target="_blank"
            rel="noopener noreferrer"
            className="lime-btn px-8 sm:px-10 py-4 rounded-2xl font-black text-sm sm:text-base inline-flex items-center gap-2.5 shrink-0"
          >
            <Send className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Kursga yozilish</span>
          </a>
        </div>
      </div>
    </section>
  );
}
