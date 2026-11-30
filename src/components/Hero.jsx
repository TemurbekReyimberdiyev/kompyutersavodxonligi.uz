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
    <section id="hero" className="relative pt-5 pb-8 sm:pt-10 sm:pb-14 overflow-hidden">
      {/* Ambient Lime Glow */}
      <div className="absolute -top-24 right-0 w-[340px] sm:w-[520px] h-[340px] sm:h-[520px] bg-[#a3e635]/15 blur-[110px] sm:blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 -left-32 w-[300px] sm:w-[420px] h-[300px] sm:h-[420px] bg-emerald-600/10 blur-[100px] sm:blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6 text-left z-10">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#a3e635]/10 border border-[#a3e635]/30 text-slate-200 text-[11px] sm:text-xs font-semibold">
              <Icon icon="solar:square-academic-cap-bold-duotone" className="w-4 h-4 text-[#a3e635] shrink-0" />
              <span>Boshlang&apos;ich va o&apos;rta daraja uchun</span>
            </div>

            <h1 className="text-[32px] xs:text-4xl sm:text-[54px] font-black tracking-tight text-white leading-[1.1]">
              Kompyuter <br />
              <span className="text-[#a3e635]">savodxonligi</span> kursi
            </h1>

            <p className="text-xs xs:text-sm sm:text-base text-slate-300 max-w-lg leading-relaxed">
              Zamonaviy hayotda zarur bo&apos;lgan kompyuter ko&apos;nikmalarini amaliy misollar orqali o&apos;rganing.
            </p>

            {/* 3 Stat Boxes — 2+1 on tiny phones, 3 across on sm+ */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5 max-w-xl">
              <div className="dark-glass-card rounded-xl sm:rounded-2xl p-3 sm:p-3.5 flex items-center gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
                  <Icon icon="solar:calendar-bold-duotone" className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] sm:text-[11px] text-slate-400 truncate">
                    Kurs davomiyligi
                  </span>
                  <span className="block text-xs sm:text-sm font-extrabold text-white mt-0.5">
                    2 oy
                  </span>
                </div>
              </div>

              <div className="dark-glass-card rounded-xl sm:rounded-2xl p-3 sm:p-3.5 flex items-center gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
                  <Icon icon="solar:play-circle-bold-duotone" className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] sm:text-[11px] text-slate-400 truncate">
                    Darslar soni
                  </span>
                  <span className="block text-xs sm:text-sm font-extrabold text-white mt-0.5">
                    24 ta dars
                  </span>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 dark-glass-card rounded-xl sm:rounded-2xl p-3 sm:p-3.5 flex items-center gap-2.5">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
                  <Icon icon="solar:chart-bold-duotone" className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] sm:text-[11px] text-slate-400 truncate">
                    Daraja
                  </span>
                  <span className="block text-xs font-extrabold text-white mt-0.5">
                    Boshlang&apos;ich → O&apos;rta
                  </span>
                </div>
              </div>
            </div>

            {/* 2 Action Buttons — full width on mobile for easy thumb tap */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="https://t.me/temuurbek_21"
                target="_blank"
                rel="noopener noreferrer"
                className="lime-btn px-6 py-3.5 rounded-xl font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 min-h-[48px] active:scale-[0.98]"
              >
                <span>Kursga yozilish</span>
                <Icon icon="solar:arrow-right-bold" className="w-4 h-4" />
              </a>

              <button
                onClick={onGoToLessons}
                className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-lime-500/35 hover:border-[#a3e635] text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[48px] active:scale-[0.98]"
              >
                <span>Kurs dasturi</span>
                <Icon icon="solar:book-bookmark-bold-duotone" className="w-4.5 h-4.5 text-[#a3e635]" />
              </button>
            </div>

            {/* Social Proof Row */}
            <div className="flex flex-wrap items-center justify-between sm:justify-start gap-3 sm:gap-6 pt-1">
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  <img
                    src="/audience-student.jpg"
                    alt="Tinglovchi"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border-2 border-[#050a07]"
                  />
                  <img
                    src="/audience-teacher.jpg"
                    alt="Tinglovchi"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border-2 border-[#050a07]"
                  />
                  <img
                    src="/audience-worker.jpg"
                    alt="Tinglovchi"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border-2 border-[#050a07]"
                  />
                </div>
                <span className="text-xs sm:text-sm font-bold text-slate-200">
                  2 000+ tinglovchi ishonchi
                </span>
              </div>

              <div className="flex flex-col items-start gap-0.5 bg-[#a3e635]/10 border border-[#a3e635]/30 px-3.5 py-1.5 rounded-2xl">
                <div className="flex items-center gap-0.5 text-amber-400">
                  <Icon icon="solar:star-bold" className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <Icon icon="solar:star-bold" className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <Icon icon="solar:star-bold" className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <Icon icon="solar:star-bold" className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  <Icon icon="solar:star-bold" className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>
                <div className="flex items-center gap-1.5">
                  <Icon icon="solar:cup-star-bold-duotone" className="w-4 h-4 text-[#a3e635]" />
                  <span className="text-xs sm:text-sm font-black text-[#a3e635]">4.9 / 5</span>
                  <span className="text-[10px] sm:text-[11px] text-slate-300 font-medium">Tinglovchilar bahosi</span>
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
                className="w-full h-auto rounded-2xl sm:rounded-3xl object-cover shadow-[0_20px_70px_-15px_rgba(163,230,53,0.25)] border border-lime-500/20"
              />
            </div>
          </div>
        </div>

        {/* 5-Column Feature Strip — compact horizontal rows on mobile, 5 columns on desktop */}
        <div className="dark-glass-card rounded-2xl p-3.5 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 divide-y sm:divide-y-0 sm:divide-x divide-lime-500/15">
          {topStripItems.map((item, idx) => (
            <div
              key={idx}
              className={`flex flex-row sm:flex-col items-center text-left sm:text-center gap-3 sm:gap-2.5 ${
                idx === 0 ? 'pt-0.5 sm:pt-0' : 'pt-3 sm:pt-0'
              } sm:px-3`}
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shadow-[0_0_15px_rgba(163,230,53,0.12)] shrink-0">
                <Icon icon={item.icon} className="w-5 h-5 sm:w-6 sm:h-6" />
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
