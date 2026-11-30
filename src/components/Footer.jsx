import React from 'react';
import { Send, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative pt-8 pb-10 sm:pb-12 pb-[calc(2.5rem+env(safe-area-inset-bottom,0px))] overflow-hidden">
      {/* Glowing Final CTA Banner (matching bottom of reference image) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="neon-divider mb-10 opacity-70" />

        <div className="dark-glass-card rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#a3e635]/20 blur-[100px] rounded-full pointer-events-none" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 text-center md:text-left">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white leading-tight">
                O&apos;z imkoniyatlaringizni{' '}
                <span className="text-[#a3e635]">kengaytiring!</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Kompyuter savodxonligi kursiga yoziling va zamonaviy ko&apos;nikmalarni egallang!
              </p>
            </div>

            <a
              href="https://t.me/temuurbek_21"
              target="_blank"
              rel="noopener noreferrer"
              className="lime-btn px-7 sm:px-9 py-4 rounded-2xl font-black text-sm sm:text-base inline-flex items-center gap-2.5 shrink-0"
            >
              <Send className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Kursga yozilish</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-lime-500/15 text-xs text-slate-400 space-y-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#a3e635] text-[#050a07] flex items-center justify-center font-black text-xs shrink-0">
              KS
            </div>
            <div className="text-left">
              <span className="font-extrabold text-white text-sm">kompyutersavodxonligi.uz</span>
              <p className="text-[11px] text-slate-400">IT Park Xorazm • Reyimberdiyev Temurbek</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-[11px] text-slate-400">
            <a href="#hero" className="hover:text-[#a3e635] transition-colors">Bosh sahifa</a>
            <span className="text-slate-700">•</span>
            <a href="#lessons" className="hover:text-[#a3e635] transition-colors">Kurs dasturi</a>
            <span className="text-slate-700">•</span>
            <a href="#benefits" className="hover:text-[#a3e635] transition-colors">Afzalliklar</a>
            <span className="text-slate-700">•</span>
            <a href="#mentor" className="hover:text-[#a3e635] transition-colors">Biz haqimizda</a>
            <span className="text-slate-700">•</span>
            <a href="#pricing" className="hover:text-[#a3e635] transition-colors">Kurs Narxi</a>
          </div>

          <a
            href="https://t.me/temuurbek_21"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-white bg-[#0a180e] hover:bg-[#102416] px-4 py-2.5 rounded-xl transition-all font-semibold border border-lime-500/30"
          >
            <Send className="w-3.5 h-3.5 text-[#a3e635]" />
            <span>Telegram</span>
          </a>
        </div>

        <div className="pt-4 border-t border-lime-500/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 text-center sm:text-left">
          <p>© {new Date().getFullYear()} kompyutersavodxonligi.uz. Barcha huquqlar himoyalangan.</p>
          <div className="flex items-center gap-1.5 text-slate-400">
            <ShieldCheck className="w-4 h-4 text-[#a3e635] shrink-0" />
            <span>IT Park Xorazm • 24 ta amaliy video darslar bazasi</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
