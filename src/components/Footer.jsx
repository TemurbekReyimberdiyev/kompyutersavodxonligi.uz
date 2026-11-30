import React from 'react';
import { Icon } from '@iconify/react';

export default function Footer() {
  return (
    <section id="cta" className="pt-4 pb-12 sm:pb-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="dark-glass-card rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="absolute -left-16 -bottom-16 w-72 h-72 bg-[#a3e635]/20 blur-[90px] rounded-full pointer-events-none" />
          <div className="absolute -right-16 -top-16 w-72 h-72 bg-emerald-500/15 blur-[90px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
            {/* Left: 3D Graduation Cap on Book */}
            <div className="md:col-span-3 flex justify-center">
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 bg-[#a3e635]/20 blur-2xl rounded-full" />
                <Icon
                  icon="noto:graduation-cap"
                  className="w-28 h-28 sm:w-32 sm:h-32 relative z-10 drop-shadow-[0_12px_25px_rgba(163,230,53,0.3)]"
                />
              </div>
            </div>

            {/* Middle: Heading & Copy */}
            <div className="md:col-span-6 text-center md:text-left space-y-2">
              <h2 className="text-2xl xs:text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                O&apos;z imkoniyatlaringizni <br className="hidden sm:block" />
                <span className="text-[#a3e635]">kengaytiring!</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md mx-auto md:mx-0">
                Kompyuter savodxonligi kursiga yoziling va zamonaviy ko&apos;nikmalarni egallang.
              </p>
            </div>

            {/* Right: CTA Button + Date */}
            <div className="md:col-span-3 flex flex-col items-center md:items-end gap-2.5">
              <a
                href="https://t.me/temuurbek_21"
                target="_blank"
                rel="noopener noreferrer"
                className="lime-btn w-full md:w-auto px-7 py-4 rounded-xl font-black text-sm sm:text-base inline-flex items-center justify-center gap-2.5 shrink-0"
              >
                <Icon icon="fa6-brands:telegram" className="w-5 h-5" />
                <span>Kursga yozilish</span>
              </a>
              <div className="inline-flex items-center gap-1.5 text-xs text-slate-300 font-medium">
                <Icon icon="solar:calendar-date-bold-duotone" className="w-4 h-4 text-[#a3e635]" />
                <span>Yangi guruh: <strong className="text-white">15-dekabr</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
