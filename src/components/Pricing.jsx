import React, { useState } from 'react';
import { Send, ShieldCheck, Sparkles, Maximize2, X, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <section id="pricing" className="py-12 sm:py-20 relative">
      <div className="max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-2.5 mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#a3e635]/10 border border-[#a3e635]/35 text-[#a3e635] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Rasmiy Kurs Paketi</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white tracking-tight">
            Kurs Narxi va <span className="text-[#a3e635]">To&apos;liq Paketi</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
            Bir martalik to&apos;lov evaziga barcha 24 ta dars, yopiq baza va mentor yordamiga umrbod ega bo&apos;lasiz.
          </p>
        </div>

        {/* Course Poster Card */}
        <div className="max-w-xl sm:max-w-2xl lg:max-w-3xl mx-auto">
          <div
            className="relative group cursor-pointer rounded-2xl sm:rounded-3xl overflow-hidden border border-lime-500/35 shadow-[0_20px_60px_-15px_rgba(163,230,53,0.2)] bg-[#050a07] transition-all duration-300 hover:border-[#a3e635]"
            onClick={() => setIsZoomed(true)}
          >
            <img
              src="/course-card.jpg"
              alt="Kompyuter Savodxonligi 2.0 — Kurs Kartochkasi"
              className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
              loading="lazy"
            />
            <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 bg-[#050a07]/85 backdrop-blur-md text-[#a3e635] text-[10px] sm:text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-lg border border-lime-500/30">
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Kattalashtirib ko&apos;rish</span>
            </div>
          </div>

          {/* Separate Purchase Button */}
          <div className="mt-6 sm:mt-8 space-y-3.5">
            <a
              href="https://t.me/temuurbek_21"
              target="_blank"
              rel="noopener noreferrer"
              className="lime-btn w-full py-4 sm:py-5 px-6 sm:px-8 rounded-2xl font-black text-sm xs:text-base sm:text-lg flex items-center justify-center gap-2.5 sm:gap-3 cursor-pointer min-h-[58px] sm:min-h-[64px] text-center tracking-wide"
            >
              <Send className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
              <span>Telegram orqali xarid qilish — 199,000 so&apos;m</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 hidden xs:inline-block" />
            </a>

            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs sm:text-sm text-slate-400 font-medium pt-1">
              <span className="flex items-center gap-1.5 text-[#a3e635] font-bold">
                <ShieldCheck className="w-4 h-4" />
                100% Xavfsiz to&apos;lov
              </span>
              <span className="text-slate-600">•</span>
              <span>Click / Payme / Uzum Bank</span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="text-slate-200 font-semibold">Darhol guruhga qo&apos;shilasiz</span>
            </div>
          </div>
        </div>

        {isZoomed && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 cursor-zoom-out"
            onClick={() => setIsZoomed(false)}
          >
            <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setIsZoomed(false)}
                className="absolute -top-12 right-0 text-white bg-[#0a180e] border border-lime-500/30 hover:border-[#a3e635] px-3.5 py-1.5 rounded-full cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              >
                <span>Yopish</span>
                <X className="w-4 h-4" />
              </button>
              <img
                src="/course-card.jpg"
                alt="Kompyuter Savodxonligi 2.0 to'liq o'lchamda"
                className="w-full h-auto max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-lime-500/30 mx-auto"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
