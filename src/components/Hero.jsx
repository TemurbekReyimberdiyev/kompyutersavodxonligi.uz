import React from 'react';
import { Icon } from '@iconify/react';

const topStripItems = [
  { icon: 'solar:monitor-bold-duotone', text: "Kompyuterni ishonchli boshqarish" },
  { icon: 'solar:case-minimalistic-bold-duotone', text: "Ofis dasturlarida samarali ishlash" },
  { icon: 'solar:global-bold-duotone', text: "Internet va onlayn xizmatlardan foydalanish" },
  { icon: 'solar:shield-check-bold-duotone', text: "Raqamli xavfsizlik va ma'lumotlarni himoya qilish" },
  { icon: 'solar:graph-up-bold-duotone', text: "Ish va ta'limda samaradorlikni oshirish" },
];

export default function Hero({ onGoToLessons }) {
  return (
    <section id="hero" className="relative pt-6 pb-10 sm:pt-10 sm:pb-14 overflow-hidden">
      {/* Ambient Lime Glow */}
      <div className="absolute -top-24 right-0 w-[520px] h-[520px] bg-[#a3e635]/15 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 -left-32 w-[420px] h-[420px] bg-emerald-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left z-10">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#a3e635]/10 border border-[#a3e635]/30 text-slate-200 text-xs font-semibold">
              <Icon icon="solar:square-academic-cap-bold-duotone" className="w-4.5 h-4.5 text-[#a3e635]" />
              <span>Boshlang&apos;ich va o&apos;rta daraja uchun</span>
            </div>

            <h1 className="text-4xl xs:text-5xl sm:text-[54px] font-black tracking-tight text-white leading-[1.08]">
              Kompyuter <br />
              <span className="text-[#a3e635]">savodxonligi</span> kursi
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-lg leading-relaxed">
              Zamonaviy hayotda zarur bo&apos;lgan kompyuter ko&apos;nikmalarini amaliy misollar orqali o&apos;rganing.
            </p>

            {/* 3 Stat Boxes */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 max-w-xl">
              <div className="dark-glass-card rounded-xl sm:rounded-2xl p-3 sm:p-3.5 flex items-center gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
                  <Icon icon="solar:calendar-bold-duotone" className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[9px] sm:text-[11px] text-slate-400 truncate">
                    Kurs davomiyligi
                  </span>
                  <span className="block text-xs sm:text-sm font-extrabold text-white mt-0.5 truncate">
                    2 oy
                  </span>
                </div>
              </div>

              <div className="dark-glass-card rounded-xl sm:rounded-2xl p-3 sm:p-3.5 flex items-center gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
                  <Icon icon="solar:play-circle-bold-duotone" className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[9px] sm:text-[11px] text-slate-400 truncate">
                    Darslar soni
                  </span>
                  <span className="block text-xs sm:text-sm font-extrabold text-white mt-0.5 truncate">
                    24 ta dars
                  </span>
                </div>
              </div>

              <div className="dark-glass-card rounded-xl sm:rounded-2xl p-3 sm:p-3.5 flex items-center gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
                  <Icon icon="solar:chart-bold-duotone" className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[9px] sm:text-[11px] text-slate-400 truncate">
                    Daraja
                  </span>
                  <span className="block text-[11px] sm:text-xs font-extrabold text-white mt-0.5 truncate">
                    Boshlang&apos;ich → O&apos;rta
                  </span>
                </div>
              </div>
            </div>

            {/* 2 Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="https://t.me/temuurbek_21"
                target="_blank"
                rel="noopener noreferrer"
                className="lime-btn px-6 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm inline-flex items-center gap-2"
              >
                <span>Kursga yozilish</span>
                <Icon icon="solar:arrow-right-bold" className="w-4 h-4" />
              </a>

              <button
                onClick={onGoToLessons}
                className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-lime-500/35 hover:border-[#a3e635] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>Kurs dasturi</span>
                <Icon icon="solar:book-bookmark-bold-duotone" className="w-4.5 h-4.5 text-[#a3e635]" />
              </button>
            </div>

            {/* Social Proof Row */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  <img
                    src="/audience-student.jpg"
                    alt="Tinglovchi"
                    className="w-8 h-8 rounded-full object-cover border-2 border-[#050a07]"
                  />
                  <img
                    src="/audience-teacher.jpg"
                    alt="Tinglovchi"
                    className="w-8 h-8 rounded-full object-cover border-2 border-[#050a07]"
                  />
                  <img
                    src="/audience-worker.jpg"
                    alt="Tinglovchi"
                    className="w-8 h-8 rounded-full object-cover border-2 border-[#050a07]"
                  />
                </div>
                <span className="text-xs sm:text-sm font-bold text-slate-200">
                  2 000+ tinglovchi ishonchi
                </span>
              </div>

              <div className="flex flex-col items-start gap-1 bg-[#a3e635]/10 border border-[#a3e635]/30 px-4 py-1.5 rounded-2xl">
                <div className="flex items-center gap-0.5 text-amber-400">
                  <Icon icon="solar:star-bold" className="w-3.5 h-3.5" />
                  <Icon icon="solar:star-bold" className="w-3.5 h-3.5" />
                  <Icon icon="solar:star-bold" className="w-3.5 h-3.5" />
                  <Icon icon="solar:star-bold" className="w-3.5 h-3.5" />
                  <Icon icon="solar:star-bold" className="w-3.5 h-3.5" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icon icon="solar:cup-star-bold-duotone" className="w-4 h-4 text-[#a3e635]" />
                  <span className="text-sm font-black text-[#a3e635]">4.9 / 5</span>
                  <span className="text-[11px] text-slate-300 font-medium">Tinglovchilar bahosi</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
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

        {/* 5-Column Feature Strip directly below Hero */}
        <div className="dark-glass-card rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-lime-500/15">
          {topStripItems.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center gap-2.5 pt-3 sm:pt-0 sm:px-3"
            >
              <div className="w-11 h-11 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shadow-[0_0_15px_rgba(163,230,53,0.12)]">
                <Icon icon={item.icon} className="w-6 h-6" />
              </div>
              <span className="text-xs font-medium text-slate-200 leading-snug">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
