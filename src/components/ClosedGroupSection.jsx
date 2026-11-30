import React, { useState } from 'react';
import { Send, Lock, FileText, Video, CheckCircle2, Download, Smartphone, HelpCircle, Maximize2, X, Sparkles } from 'lucide-react';

export default function ClosedGroupSection() {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <section id="group" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
      <div className="text-center space-y-2.5 mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#a3e635]/10 border border-[#a3e635]/35 text-[#a3e635] text-xs font-bold">
          <Lock className="w-3.5 h-3.5" />
          <span>Eksklyuziv Materiallar Bazasi</span>
        </div>
        <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white tracking-tight">
          Yopiq Telegram <span className="text-[#a3e635]">Kanal</span> Qanday Ko&apos;rinishda?
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
          Har bir dars uchun video, taqdimot, testlar va amaliy fayllar to&apos;plami.
        </p>
      </div>

      <div className="dark-glass-card rounded-3xl p-4 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Telegram Mockup Frame + Full Width Image */}
          <div className="lg:col-span-7">
            <div
              className="relative group cursor-pointer rounded-2xl overflow-hidden border border-lime-500/35 shadow-2xl bg-[#050c07] transition-all duration-300 hover:border-[#a3e635]"
              onClick={() => setIsZoomed(true)}
            >
              <div className="bg-[#0a180e] text-slate-200 text-xs px-3.5 sm:px-4 py-2.5 flex items-center justify-between border-b border-lime-500/25 select-none">
                <div className="flex items-center gap-2 min-w-0 flex-1 mr-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#a3e635] shrink-0" />
                  <span className="font-semibold text-white text-[11px] sm:text-xs truncate">
                    Kompyuter Savodxonligi Materiallar
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-[#a3e635] bg-[#a3e635]/10 px-2.5 py-1 rounded-md font-bold border border-[#a3e635]/30 shrink-0">
                  <Lock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                  <span>Yopiq Guruh</span>
                </div>
              </div>

              <div className="relative overflow-hidden">
                <img
                  src="/telegram-group.png"
                  alt="Yopiq Telegram Guruh - Kompyuter Savodxonligi Materiallar"
                  className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01]"
                  loading="lazy"
                />
                <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-[#050a07]/85 backdrop-blur-md text-[#a3e635] border border-lime-500/30 text-[10px] sm:text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-md">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Kattalashtirib ko&apos;rish</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 1 ta dars tarkibi */}
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#a3e635]">Har Bir Dars Tarkibi</span>
              <h3 className="text-lg sm:text-xl font-extrabold text-white">
                1 ta dars ichida nimalar beriladi?
              </h3>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#07130b] border border-lime-500/20">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center shrink-0">
                    <Video className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate">1. To&apos;liq HD Video Dars</h4>
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-[#a3e635] bg-[#a3e635]/10 px-2.5 py-1 rounded-lg shrink-0">
                  30–45 daq
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#07130b] border border-lime-500/20">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate">2. Taqdimot va Slaydlar</h4>
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-[#a3e635] bg-[#a3e635]/10 px-2.5 py-1 rounded-lg shrink-0">
                  PDF format
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#07130b] border border-lime-500/20">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate">3. Amaliy Test Topshiriqlari</h4>
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-[#a3e635] bg-[#a3e635]/10 px-2.5 py-1 rounded-lg shrink-0">
                  DOCX test
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#07130b] border border-lime-500/20">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center shrink-0">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white truncate">4. Test Javoblari va Tahlili</h4>
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-[#a3e635] bg-[#a3e635]/10 px-2.5 py-1 rounded-lg shrink-0">
                  TXT kalitlar
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Concise Feature Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-lime-500/15">
          <div className="p-3.5 sm:p-4 rounded-2xl bg-[#07130b] border border-lime-500/15 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center shrink-0">
              <Download className="w-4 h-4" />
            </div>
            <h5 className="text-xs sm:text-sm font-extrabold text-white">Bir Umrlik Kirish</h5>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-[#07130b] border border-lime-500/15 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <h5 className="text-xs sm:text-sm font-extrabold text-white">Internetsiz Ko&apos;rish</h5>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-[#07130b] border border-lime-500/15 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <h5 className="text-xs sm:text-sm font-extrabold text-white">Tartibli Navigatsiya</h5>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-[#07130b] border border-lime-500/15 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#a3e635]/15 text-[#a3e635] flex items-center justify-center shrink-0">
              <Send className="w-4 h-4" />
            </div>
            <h5 className="text-xs sm:text-sm font-extrabold text-white">To&apos;g&apos;ridan-to&apos;g&apos;ri Mentor</h5>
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
              className="absolute -top-11 right-0 text-white bg-[#0a180e] border border-lime-500/30 hover:border-[#a3e635] px-3 py-1.5 rounded-full cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            >
              <span>Yopish</span>
              <X className="w-4 h-4" />
            </button>
            <img
              src="/telegram-group.png"
              alt="Yopiq Telegram Kanal to'liq o'lchamda"
              className="w-full h-auto max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-lime-500/30 mx-auto"
            />
          </div>
        </div>
      )}
    </section>
  );
}
