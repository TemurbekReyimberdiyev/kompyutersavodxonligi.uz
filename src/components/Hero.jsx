import React from 'react';
import { Calendar, Layers, Play, ArrowRight } from 'lucide-react';

export default function Hero({ onGoToLessons, onGoToVideo }) {
  return (
    <section id="hero" className="relative pt-8 pb-16 sm:pt-14 sm:pb-24 overflow-hidden">
      {/* Ambient Lime & Emerald Background Glows */}
      <div className="absolute -top-24 right-0 w-[520px] h-[520px] bg-[#a3e635]/15 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 -left-32 w-[420px] h-[420px] bg-emerald-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7 text-left z-10">
            <h1 className="text-4xl xs:text-5xl sm:text-6xl font-black tracking-tight text-white leading-[1.08]">
              Kompyuter <br className="hidden sm:block" />
              <span className="text-[#a3e635]">savodxonligi</span> kursi
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed font-normal">
              Zamonaviy hayotda kompyuter savodxonligi — zaruriy ko&apos;nikma!
            </p>

            {/* 2 Stat Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-lg">
              <div className="dark-glass-card rounded-2xl p-3.5 sm:p-4 flex items-center gap-3">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] sm:text-xs text-slate-400 font-medium truncate">
                    Kurs davomiyligi
                  </span>
                  <span className="block text-base sm:text-xl font-extrabold text-white mt-0.5">
                    2 oy
                  </span>
                </div>
              </div>

              <div className="dark-glass-card rounded-2xl p-3.5 sm:p-4 flex items-center gap-3">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] sm:text-xs text-slate-400 font-medium truncate">
                    To&apos;liq o&apos;quv dasturi
                  </span>
                  <span className="block text-base sm:text-xl font-extrabold text-white mt-0.5">
                    24 ta mavzu
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={onGoToVideo}
                className="lime-btn px-5 sm:px-7 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm inline-flex items-center gap-2.5 cursor-pointer"
              >
                <span className="w-5 h-5 rounded-full bg-[#050a07] text-[#a3e635] flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                </span>
                <span>Kurs haqida video</span>
              </button>

              <button
                onClick={onGoToLessons}
                className="px-5 sm:px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-lime-500/35 hover:border-[#a3e635] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>Kurs dasturi</span>
                <ArrowRight className="w-4 h-4 text-[#a3e635]" />
              </button>
            </div>
          </div>

          {/* Right Visual: Glowing Laptop with Office 3D Icons */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-xl">
              <div className="absolute -inset-6 bg-[#a3e635]/20 blur-3xl rounded-full -z-10 opacity-70" />
              <img
                src="/hero-laptop.jpg"
                alt="Kompyuter savodxonligi kursi — Windows, Word, Excel, PowerPoint"
                className="w-full h-auto rounded-3xl object-cover shadow-[0_20px_70px_-15px_rgba(163,230,53,0.25)] border border-lime-500/20"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Glowing Divider */}
      <div className="neon-divider max-w-6xl mx-auto mt-14 sm:mt-20 opacity-80" />
    </section>
  );
}
