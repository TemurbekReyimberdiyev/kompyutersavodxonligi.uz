import React from 'react';
import { Globe, Printer } from 'lucide-react';

const skills = [
  {
    title: "Windows va kompyuter bilan ishlash",
    icon: (
      <div className="w-12 h-12 flex items-center justify-center">
        <img
          src="/logo-windows.png"
          alt="Windows 11"
          className="w-11 h-11 object-contain drop-shadow-[0_6px_16px_rgba(56,189,248,0.45)]"
        />
      </div>
    ),
  },
  {
    title: "Hujjatlar tayyorlash (Word)",
    icon: (
      <div className="w-12 h-12 flex items-center justify-center">
        <img
          src="/logo-word.png"
          alt="Microsoft Word"
          className="w-11 h-11 object-contain drop-shadow-[0_6px_16px_rgba(37,99,235,0.45)]"
        />
      </div>
    ),
  },
  {
    title: "Jadvallar va hisob-kitob (Excel)",
    icon: (
      <div className="w-12 h-12 flex items-center justify-center">
        <img
          src="/logo-excel.png"
          alt="Microsoft Excel"
          className="w-11 h-11 object-contain drop-shadow-[0_6px_16px_rgba(16,185,129,0.45)]"
        />
      </div>
    ),
  },
  {
    title: "Taqdimotlar yaratish (PowerPoint)",
    icon: (
      <div className="w-12 h-12 flex items-center justify-center">
        <img
          src="/logo-powerpoint.png"
          alt="Microsoft PowerPoint"
          className="w-11 h-11 object-contain drop-shadow-[0_6px_16px_rgba(234,88,12,0.45)]"
        />
      </div>
    ),
  },
  {
    title: "Internet va brauzerlar bilan ishlash",
    icon: (
      <div className="w-12 h-12 rounded-xl bg-[#a3e635]/15 border border-[#a3e635]/35 flex items-center justify-center text-[#a3e635] shadow-[0_6px_20px_rgba(163,230,53,0.2)]">
        <Globe className="w-7 h-7" />
      </div>
    ),
  },
  {
    title: "Printer, skaner va MFU bilan ishlash",
    icon: (
      <div className="w-12 h-12 rounded-xl bg-[#a3e635]/15 border border-[#a3e635]/35 flex items-center justify-center text-[#a3e635] shadow-[0_6px_20px_rgba(163,230,53,0.2)]">
        <Printer className="w-7 h-7" />
      </div>
    ),
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* White Skewed Ribbon Title matching reference */}
        <div className="flex justify-center mb-10 sm:mb-12">
          <div className="bg-white text-[#050a07] px-7 sm:px-10 py-2.5 sm:py-3 rounded-xl -skew-x-12 shadow-[0_0_30px_rgba(163,230,53,0.25)] border-2 border-[#a3e635]/60">
            <h2 className="skew-x-12 text-lg xs:text-xl sm:text-2xl font-black tracking-tight text-center">
              Kursda nimalarni o&apos;rganasiz?
            </h2>
          </div>
        </div>

        {/* 6 Skill Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              className="dark-glass-card rounded-2xl p-5 flex flex-col items-center text-center gap-4 group hover:-translate-y-1"
            >
              <div className="group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <h3 className="text-xs sm:text-sm font-semibold text-slate-200 leading-snug">
                {skill.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
