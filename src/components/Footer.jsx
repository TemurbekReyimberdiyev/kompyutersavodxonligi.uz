import React from 'react';
import { Send, Calendar } from 'lucide-react';

export default function Footer() {
  return (
    <section id="cta" className="pt-4 pb-12 sm:pb-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="dark-glass-card rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          {/* Bottom Lime Glow */}
          <div className="absolute -left-16 -bottom-16 w-72 h-72 bg-[#a3e635]/20 blur-[90px] rounded-full pointer-events-none" />
          <div className="absolute -right-16 -top-16 w-72 h-72 bg-emerald-500/15 blur-[90px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
            {/* Left: 3D Graduation Cap on Green Book SVG */}
            <div className="md:col-span-3 flex justify-center">
              <svg
                className="w-36 h-32 sm:w-44 sm:h-36 drop-shadow-[0_12px_25px_rgba(163,230,53,0.25)]"
                viewBox="0 0 200 160"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="bookCover" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#65a30d" />
                    <stop offset="100%" stopColor="#14532d" />
                  </linearGradient>
                  <linearGradient id="capTop" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#334155" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                </defs>
                {/* Green Book Base */}
                <path d="M25 112 L105 90 L175 112 L175 138 L95 155 L25 132 Z" fill="url(#bookCover)" stroke="#a3e635" strokeOpacity="0.4" strokeWidth="1.5" />
                {/* Book Pages */}
                <path d="M29 116 L95 136 L171 117 L171 133 L95 150 L29 129 Z" fill="#e2e8f0" />
                <path d="M29 122 L95 142 L171 123" stroke="#94a3b8" strokeWidth="1" />
                {/* Cap Crown */}
                <path d="M58 68 C58 55 142 55 142 68 L142 88 C142 98 58 98 58 88 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.2" />
                {/* Cap Mortarboard */}
                <polygon points="100,26 176,56 100,84 24,56" fill="url(#capTop)" stroke="#64748b" strokeWidth="1.5" />
                {/* Gold Button & Tassel */}
                <circle cx="100" cy="54" r="4.5" fill="#fbbf24" />
                <path d="M100 54 L145 70 L145 104" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M141 104 L149 104 L151 122 L139 122 Z" fill="#f59e0b" />
              </svg>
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
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Kursga yozilish</span>
              </a>
              <div className="inline-flex items-center gap-1.5 text-xs text-slate-300 font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#a3e635]" />
                <span>Yangi guruh: <strong className="text-white">15-dekabr</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
