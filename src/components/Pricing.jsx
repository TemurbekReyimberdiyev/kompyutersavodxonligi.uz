import React, { useState } from 'react';
import { Send, ShieldCheck, Sparkles, Maximize2, X, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#104c96] text-xs font-bold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0088cc]" />
            <span>Rasmiy Kurs Paketi</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Kurs Narxi va To'liq Paketi
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto px-2 sm:px-0 leading-relaxed">
            Bir martalik to'lov evaziga barcha 24 ta dars, yopiq baza va mentor yordamiga umrbod ega bo'lasiz.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* KURS CARDI RASMI (1024x1024 HD POSTER) */}
        {/* ========================================================================= */}
        <div className="max-w-xl sm:max-w-2xl lg:max-w-3xl mx-auto">
          <div
            className="relative group cursor-pointer rounded-2xl sm:rounded-3xl overflow-hidden border border-sky-500/30 shadow-2xl shadow-blue-950/20 bg-slate-900 transition-all duration-300 hover:shadow-cyan-500/20 hover:border-sky-400"
            onClick={() => setIsZoomed(true)}
          >
            {/* Rasm */}
            <img
              src="/course-card.jpg"
              alt="Kompyuter Savodxonligi 2.0 — Kurs Kartochkasi"
              className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
              loading="lazy"
            />

            {/* Hover Zoom Badge */}
            <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 bg-slate-950/80 backdrop-blur-md text-white text-[10px] sm:text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-lg border border-white/10 opacity-90 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Kattalashtirib ko'rish</span>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* ALOHIDA SOTIB OLISH TUGMASI (RASMNI PASTIDA) */}
          {/* ========================================================================= */}
          <div className="mt-6 sm:mt-8 space-y-3.5">
            <a
              href="https://t.me/temuurbek_21"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 sm:py-5 px-6 sm:px-8 rounded-2xl bg-gradient-to-r from-[#22c55e] via-[#16a34a] to-[#15803d] hover:brightness-110 text-white font-black text-sm xs:text-base sm:text-lg flex items-center justify-center gap-2.5 sm:gap-3 shadow-xl shadow-green-600/30 hover:shadow-2xl hover:shadow-green-600/40 hover:-translate-y-0.5 transition-all active:scale-98 cursor-pointer min-h-[58px] sm:min-h-[64px] text-center tracking-wide"
            >
              <Send className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
              <span>Telegram orqali xarid qilish — 199,000 so'm</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 hidden xs:inline-block" />
            </a>

            {/* To'lov kafolatlari */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs sm:text-sm text-slate-500 font-medium pt-1">
              <span className="flex items-center gap-1.5 text-emerald-600 font-bold">
                <ShieldCheck className="w-4 h-4" />
                100% Xavfsiz to'lov
              </span>
              <span className="text-slate-300">•</span>
              <span>Click / Payme / Uzum Bank</span>
              <span className="text-slate-300 hidden sm:inline">•</span>
              <span className="text-slate-700 font-semibold">Darhol guruhga qo'shilasiz</span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ZOOM MODAL VIEW */}
        {/* ========================================================================= */}
        {isZoomed && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 cursor-zoom-out"
            onClick={() => setIsZoomed(false)}
          >
            <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setIsZoomed(false)}
                className="absolute -top-12 right-0 sm:right-2 text-white bg-slate-800/90 hover:bg-slate-700 px-3.5 py-1.5 rounded-full transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold shadow-xl border border-white/10"
              >
                <span>Yopish</span>
                <X className="w-4 h-4" />
              </button>
              <img
                src="/course-card.jpg"
                alt="Kompyuter Savodxonligi 2.0 to'liq o'lchamda"
                className="w-full h-auto max-h-[85vh] object-contain rounded-2xl sm:rounded-3xl shadow-2xl border border-white/20 mx-auto"
              />
              <div className="mt-4 text-center">
                <a
                  href="https://t.me/temuurbek_21"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl shadow-lg hover:brightness-110"
                >
                  <Send className="w-4 h-4" />
                  <span>Telegram orqali xarid qilish</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
