import React from 'react';
import { Monitor, CheckCircle2, User, FileCheck2, Play, Globe, Flag } from 'lucide-react';

const timelineModules = [
  {
    num: '01',
    title: 'Kompyuter bilan tanishuv',
    count: '(3 ta dars)',
    desc: 'Asosiy tushunchalar, qurilmalar, sozlamalar',
    icon: (
      <img
        src="/logo-windows.png"
        alt="Windows"
        className="w-8 h-8 object-contain"
      />
    ),
  },
  {
    num: '02',
    title: 'Microsoft Word',
    count: '(4 ta dars)',
    desc: 'Matn bilan ishlash, formatlash, hujjat tayyorlash',
    icon: (
      <img
        src="/logo-word.png"
        alt="Microsoft Word"
        className="w-8 h-8 object-contain"
      />
    ),
  },
  {
    num: '03',
    title: 'Microsoft Excel',
    count: '(5 ta dars)',
    desc: 'Jadvallar, formulalar, hisob-kitoblar, amaliy misollar',
    icon: (
      <img
        src="/logo-excel.png"
        alt="Microsoft Excel"
        className="w-8 h-8 object-contain"
      />
    ),
  },
  {
    num: '04',
    title: 'Microsoft PowerPoint',
    count: '(3 ta dars)',
    desc: 'Taqdimotlar yaratish, dizayn va effektlar',
    icon: (
      <img
        src="/logo-powerpoint.png"
        alt="Microsoft PowerPoint"
        className="w-8 h-8 object-contain"
      />
    ),
  },
  {
    num: '05',
    title: 'Internet va onlayn xizmatlar',
    count: '(4 ta dars)',
    desc: "Qidiruv, e-pochta, bulutli xizmatlar, onlayn to'lovlar",
    icon: (
      <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400">
        <Globe className="w-5 h-5" />
      </div>
    ),
  },
  {
    num: '06',
    title: 'Amaliy loyiha va yakun',
    count: '(5 ta dars)',
    desc: 'Kompleks topshiriqlar va yakuniy loyiha',
    icon: (
      <div className="w-8 h-8 rounded-lg bg-[#a3e635]/15 border border-[#a3e635]/35 flex items-center justify-center text-[#a3e635]">
        <Flag className="w-5 h-5" />
      </div>
    ),
  },
];

export default function LessonsSection({ onOpenPreview }) {
  return (
    <section id="lessons" className="py-10 sm:py-14 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Heading */}
        <div className="flex flex-wrap items-baseline gap-2.5">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white tracking-tight">
            Kurs dasturi
          </h2>
          <span className="text-lg sm:text-2xl font-extrabold text-[#a3e635]">
            (2 oy, 24 ta dars)
          </span>
        </div>

        {/* 2-Column Layout: 01-06 Timeline + Video Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: 01-06 Vertical Timeline */}
          <div className="lg:col-span-7 relative space-y-5">
            {/* Vertical dashed line connecting badges */}
            <div className="absolute left-[18px] top-5 bottom-5 w-px border-l-2 border-dashed border-[#a3e635]/35 pointer-events-none" />

            {timelineModules.map((mod) => (
              <div
                key={mod.num}
                className="relative flex items-center gap-4 group"
              >
                {/* Number Pill */}
                <div className="relative z-10 w-9 h-9 rounded-lg bg-[#0c1c11] border border-[#a3e635]/50 text-[#a3e635] text-xs font-black flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(163,230,53,0.18)]">
                  {mod.num}
                </div>

                {/* Program Icon */}
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  {mod.icon}
                </div>

                {/* Text */}
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-extrabold text-white leading-snug">
                    {mod.title}{' '}
                    <span className="text-xs sm:text-sm font-semibold text-[#a3e635]/90">
                      {mod.count}
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 leading-snug">
                    {mod.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Video Preview Card */}
          <div className="lg:col-span-5">
            <div
              onClick={onOpenPreview}
              className="dark-glass-card rounded-3xl overflow-hidden cursor-pointer group relative"
            >
              <div className="relative aspect-[16/10] bg-[#061009] overflow-hidden">
                <img
                  src="/curriculum-laptop.jpg"
                  alt="Kurs haqida qisqa video"
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050a07] via-[#050a07]/25 to-transparent" />

                {/* Centered Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/15 backdrop-blur-md border-2 border-[#a3e635] flex items-center justify-center text-white shadow-[0_0_30px_rgba(163,230,53,0.45)] group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 fill-white ml-1" />
                  </div>
                </div>

                {/* Bottom Overlay Title + Timestamp */}
                <div className="absolute inset-x-0 bottom-0 px-4 py-3 flex items-center justify-between text-xs sm:text-sm font-bold text-white">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-[#a3e635]/20 border border-[#a3e635]/50 text-[#a3e635] flex items-center justify-center">
                      <Play className="w-3 h-3 fill-current" />
                    </span>
                    <span>Kurs haqida qisqa video</span>
                  </div>
                  <span className="text-slate-300 font-semibold text-xs">02:35</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Bottom Guarantees Strip */}
        <div className="dark-glass-card rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-lime-500/15">
          <div className="flex items-center gap-3 pt-2 sm:pt-0 sm:px-2">
            <div className="w-10 h-10 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
              <Monitor className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-200 leading-snug">
              Nazariya va amaliy mashg&apos;ulotlar
            </span>
          </div>

          <div className="flex items-center gap-3 pt-3 sm:pt-0 sm:px-4">
            <div className="w-10 h-10 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-200 leading-snug">
              Amaliy loyihalar va topshiriqlar
            </span>
          </div>

          <div className="flex items-center gap-3 pt-3 sm:pt-0 sm:px-4">
            <div className="w-10 h-10 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
              <User className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-200 leading-snug">
              Tajribali o&apos;qituvchilar
            </span>
          </div>

          <div className="flex items-center gap-3 pt-3 sm:pt-0 sm:px-4">
            <div className="w-10 h-10 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-200 leading-snug">
              Kurs yakunida sertifikat
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
