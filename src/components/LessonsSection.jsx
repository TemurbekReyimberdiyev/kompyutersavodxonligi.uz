import React, { useState } from 'react';
import { ClipboardList, ChevronDown, PlayCircle, Send, CheckCircle2 } from 'lucide-react';
import { modules5Data } from '../data/lessonsData';

const romanNumerals = ['I', 'II', 'III', 'IV', 'V'];

const summaryModules = [
  {
    roman: 'I',
    title: 'Kompyuter bilan tanishuv',
    count: '3 ta mavzu',
    desc: 'Kompyuter, operatsion tizim, internet va brauzerlar',
  },
  {
    roman: 'II',
    title: 'Word',
    count: '9 ta mavzu',
    desc: 'Hujjatlar, stillar, jadvallar, rasmlar va boshqa imkoniyatlar',
  },
  {
    roman: 'III',
    title: 'Excel',
    count: '8 ta mavzu',
    desc: 'Jadvallar, formulalar, funksiyalar, tahlil va hisobotlar',
  },
  {
    roman: 'IV',
    title: 'PowerPoint',
    count: '2 ta mavzu',
    desc: 'Slaydlar, dizayn va taqdimotlar',
  },
  {
    roman: 'V',
    title: 'Amaliy qism',
    count: '2 ta mavzu',
    desc: 'Printer, skaner bilan ishlash va yakuniy imtihon',
  },
];

export default function LessonsSection({ onOpenPreview }) {
  const [showFullDetails, setShowFullDetails] = useState(false);
  const [openModuleId, setOpenModuleId] = useState(1);

  return (
    <section id="lessons" className="py-10 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Main Reference Card: Kurs dasturi (24 ta mavzu) */}
        <div className="dark-glass-card rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-[#a3e635]/12 blur-[100px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Heading */}
            <div className="lg:col-span-3 flex flex-col items-start gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#a3e635]/15 border border-[#a3e635]/40 flex items-center justify-center text-[#a3e635] shrink-0">
                  <ClipboardList className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                    Kurs dasturi
                  </h2>
                  <p className="text-sm sm:text-base font-bold text-[#a3e635]">
                    (24 ta mavzu)
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowFullDetails(!showFullDetails)}
                className="mt-2 inline-flex items-center gap-2 text-xs font-bold text-[#a3e635] hover:text-white bg-[#a3e635]/10 hover:bg-[#a3e635]/20 border border-[#a3e635]/30 px-4 py-2 rounded-xl transition-all cursor-pointer"
              >
                <span>{showFullDetails ? "Batafsil ro'yxatni yopish" : "24 ta darsni ko'rish"}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showFullDetails ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Center: I - V Roman Module List */}
            <div className="lg:col-span-5 space-y-4">
              {summaryModules.map((mod, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setShowFullDetails(true);
                    setOpenModuleId(idx + 1);
                  }}
                  className="flex items-start gap-3 group cursor-pointer"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#a3e635] mt-2 shrink-0 shadow-[0_0_10px_#a3e635]" />
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-white group-hover:text-[#a3e635] transition-colors">
                      {mod.roman}. {mod.title}{' '}
                      <span className="text-slate-400 font-semibold text-xs sm:text-sm">
                        ({mod.count})
                      </span>
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Curriculum Laptop */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <img
                src="/curriculum-laptop.jpg"
                alt="Kurs dasturi — 24 ta amaliy mavzu"
                className="w-full max-w-xs sm:max-w-sm rounded-2xl object-cover shadow-[0_15px_45px_-10px_rgba(163,230,53,0.2)] border border-lime-500/20"
              />
            </div>
          </div>

          {/* Expandable Full 24 Lessons Accordion */}
          {showFullDetails && (
            <div className="mt-8 pt-8 border-t border-lime-500/20 space-y-3 relative z-10">
              {modules5Data.map((mod, idx) => {
                const isOpen = openModuleId === mod.id;
                return (
                  <div
                    key={mod.id}
                    className="rounded-2xl bg-[#050c07]/90 border border-lime-500/20 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenModuleId(isOpen ? null : mod.id)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-lime-500/5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-lg bg-[#a3e635]/15 border border-[#a3e635]/40 text-[#a3e635] text-xs font-black flex items-center justify-center shrink-0">
                          {romanNumerals[idx]}
                        </span>
                        <div className="min-w-0">
                          <h4 className="text-sm sm:text-base font-bold text-white truncate">
                            {mod.title}
                          </h4>
                          <p className="text-xs text-slate-400 truncate">{mod.subtitle}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs font-bold text-[#a3e635] hidden sm:inline">
                          {mod.lessonsCount} ta dars
                        </span>
                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-[#a3e635]' : ''}`} />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 pt-2 border-t border-lime-500/10 divide-y divide-white/5">
                        {mod.lessons.map((lesson) => (
                          <div
                            key={lesson.number}
                            className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                          >
                            <div className="flex items-start gap-3">
                              <span className="text-xs font-extrabold text-[#a3e635] bg-[#a3e635]/10 px-2 py-0.5 rounded-md mt-0.5">
                                #{lesson.number}
                              </span>
                              <div>
                                <h5 className="text-xs sm:text-sm font-bold text-slate-100">
                                  {lesson.title}
                                </h5>
                                <p className="text-[11px] text-slate-400 mt-0.5">{lesson.desc}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2.5 shrink-0 pl-9 sm:pl-0">
                              <span className="text-[11px] text-slate-400">{lesson.duration}</span>
                              {lesson.isPreview ? (
                                <button
                                  onClick={onOpenPreview}
                                  className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#a3e635] text-[#050a07] px-3 py-1.5 rounded-lg hover:bg-[#bef264] cursor-pointer"
                                >
                                  <PlayCircle className="w-3.5 h-3.5" />
                                  <span>Bepul ko&apos;rish</span>
                                </button>
                              ) : (
                                <a
                                  href="https://t.me/temuurbek_21"
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a3e635] bg-[#a3e635]/10 border border-[#a3e635]/30 px-3 py-1.5 rounded-lg hover:bg-[#a3e635]/20"
                                >
                                  <Send className="w-3 h-3" />
                                  <span>Yopiq guruh</span>
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 4 Bottom Guarantees Strip (matching reference directly below Kurs dasturi) */}
        <div className="dark-glass-card rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-lime-500/15">
          <div className="flex items-center gap-3 pt-2 sm:pt-0 sm:px-2">
            <div className="w-10 h-10 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 12 12 17 22 12" />
                <polyline points="2 17 12 22 22 17" />
              </svg>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-200 leading-snug">
              Nazariya va amaliy mashg&apos;ulotlar
            </span>
          </div>

          <div className="flex items-center gap-3 pt-3 sm:pt-0 sm:px-4">
            <div className="w-10 h-10 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="2" y1="20" x2="22" y2="20" />
              </svg>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-200 leading-snug">
              Amaliy loyihalar va topshiriqlar
            </span>
          </div>

          <div className="flex items-center gap-3 pt-3 sm:pt-0 sm:px-4">
            <div className="w-10 h-10 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-200 leading-snug">
              Tajribali o&apos;qituvchilar
            </span>
          </div>

          <div className="flex items-center gap-3 pt-3 sm:pt-0 sm:px-4">
            <div className="w-10 h-10 rounded-xl bg-[#a3e635]/10 border border-[#a3e635]/30 flex items-center justify-center text-[#a3e635] shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-slate-200 leading-snug">
              Kurs yakunida bilimni baholash
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
