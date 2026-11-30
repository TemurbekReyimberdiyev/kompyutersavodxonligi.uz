import React from 'react';
import { Play, Send, ShieldCheck } from 'lucide-react';

export default function VideoPreview() {
  return (
    <section id="preview" className="py-14 sm:py-20 relative">
      <div className="max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        {/* Section Header */}
        <div className="space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#a3e635]/10 border border-[#a3e635]/35 text-[#a3e635] text-xs font-bold">
            <Play className="w-3 h-3 fill-[#a3e635]" />
            <span>1-Dars Namoyishi (Mutlaqo Bepul)</span>
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white tracking-tight">
            Kurs haqida video va <span className="text-[#a3e635]">1-dars</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto px-2 sm:px-0 leading-relaxed">
            O&apos;qitish uslubi va sifatiga ishonch hosil qilishingiz uchun birinchi amaliy dars hamma uchun ochiq.
          </p>
        </div>

        {/* Video Player Frame */}
        <div className="max-w-3xl lg:max-w-4xl mx-auto dark-glass-card rounded-2xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(163,230,53,0.18)]">
          {/* Top Frame Bar */}
          <div className="bg-[#07110a] px-4 py-2.5 flex items-center justify-between border-b border-lime-500/20">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#a3e635]" />
            </div>
            <span className="text-[11px] font-medium text-slate-400 truncate max-w-[200px] xs:max-w-xs sm:max-w-md">
              1-Dars: Kompyuter Texnik Asoslari • HD Video
            </span>
            <span className="text-[10px] bg-[#a3e635] text-[#050a07] font-black px-2 py-0.5 rounded-sm">
              HD
            </span>
          </div>

          {/* Aspect Video */}
          <div className="relative aspect-video bg-black">
            <iframe
              className="w-full h-full"
              src="https://www.youtube-nocookie.com/embed/8aGhZQkoFbQ?rel=0"
              title="Kompyuter Savodxonligi 1-Dars Preview"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>

        {/* Video Bottom Note */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-1.5 text-center sm:text-left">
            <ShieldCheck className="w-4 h-4 text-[#a3e635] shrink-0" />
            <span>
              Qolgan <strong className="text-white">23 ta amaliy dars</strong> yopiq Telegram guruhda jamlangan:
            </span>
          </div>
          <a
            href="https://t.me/temuurbek_21"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[#a3e635] font-bold hover:underline"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Telegram orqali qo&apos;shilish</span>
          </a>
        </div>
      </div>
    </section>
  );
}
